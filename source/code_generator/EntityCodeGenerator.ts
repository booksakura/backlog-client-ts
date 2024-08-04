import * as ts from "typescript";

interface Info {
	filename: string;
	typename: string;
	union: PropertyInfoList[];
}

interface PropertyInfoList {
	properties: PropertyInfo[];
}

interface PropertyInfo {
	name: string;
	type: string[];
	optional: boolean;
}

class EntityCodeGenerator {
	private readonly host: ts.CompilerHost;
	private readonly program: ts.Program;
	private readonly checker: ts.TypeChecker;
	constructor(private config_path: string) {
		const tsconfig = ts.readConfigFile(this.config_path, ts.sys.readFile);
		const options = ts.parseJsonConfigFileContent(
			tsconfig.config,
			ts.sys,
			"./",
		);
		this.host = ts.createCompilerHost(options.options);
		this.program = ts.createProgram(
			options.fileNames,
			options.options,
			this.host,
		);
		this.checker = this.program.getTypeChecker();
	}

	public visitAllFiles() {
		const list: Info[] = [];
		const visit = (node: ts.Node, sourceFile: ts.SourceFile) => {
			const info = this.visit(node, sourceFile);
			if (info) {
				list.push(info);
			}
			ts.forEachChild(node, (n: ts.Node) => {
				visit(n, sourceFile);
			});
		};
		this.program
			.getSourceFiles()
			.filter(
				(sourceFile) =>
					!sourceFile.isDeclarationFile &&
					this.isTargetFile(sourceFile.fileName),
			)
			.forEach((sourceFile, _) => {
				ts.forEachChild(sourceFile, (node: ts.Node) => {
					visit(node, sourceFile);
				});
			});

		console.log(JSON.stringify(list));
	}

	private isTargetFile(fileName: string): boolean {
		return fileName.startsWith(`${process.cwd()}/src/entities`);
	}

	private visit(node: ts.Node, sourceFile: ts.SourceFile): Info | null {
		if (ts.isInterfaceDeclaration(node)) {
			//
			return {
				filename: sourceFile.fileName,
				typename: node.name.text,
				union: [
					{ properties: this.getInterfaceProperties(node, this.checker) },
				],
			};
		}
		if (ts.isTypeAliasDeclaration(node)) {
			//
			return {
				filename: sourceFile.fileName,
				typename: node.name.text,
				union: this.getTypeAliasProperties(node, this.checker),
			};
		}
		return null;
	}

	private getInterfaceProperties(
		node: ts.InterfaceDeclaration,
		checker: ts.TypeChecker,
	): PropertyInfo[] {
		const properties: PropertyInfo[] = [];

		const collectProperties = (type: ts.Type) => {
			for (const baseType of type.getBaseTypes() ?? []) {
				collectProperties(baseType);
			}
			const props = type.getProperties();
			for (const prop of props) {
				if (!prop.valueDeclaration) {
					continue;
				}
				const propType = checker.getTypeOfSymbolAtLocation(
					prop,
					prop.valueDeclaration,
				);

				const typeName = Array.from(
					new Set(this.extractTypes(propType, checker)),
				);
				const optional = !!(prop.flags & ts.SymbolFlags.Optional);
				properties.push({ name: prop.getName(), type: typeName, optional });
			}
		};
		const type = checker.getTypeAtLocation(node);
		collectProperties(type);
		return properties;
	}

	private extractTypes(type: ts.Type, checker: ts.TypeChecker): string[] {
		if (type.isUnion()) {
			return type.types.flatMap((t) => this.classifyType(t, checker));
		}
		return this.classifyType(type, checker);
	}

	private classifyType(type: ts.Type, checker: ts.TypeChecker): string[] {
		if (
			(type.flags & ts.TypeFlags.String) |
			(type.flags & ts.TypeFlags.StringLiteral)
		) {
			return ["string"];
		}
		if (type.flags & ts.TypeFlags.TemplateLiteral) {
			return ["string"];
		}

		if (
			type.flags & ts.TypeFlags.Number ||
			type.flags & ts.TypeFlags.NumberLiteral
		) {
			return ["number"];
		}
		if (
			type.flags & ts.TypeFlags.Boolean ||
			type.flags & ts.TypeFlags.BooleanLiteral
		) {
			return ["boolean"];
		}
		if (type.flags & ts.TypeFlags.Undefined) {
			return ["undefined"];
		}
		if (type.flags & ts.TypeFlags.Null) {
			return ["null"];
		}
		if (type.flags & ts.TypeFlags.Unknown) {
			return ["unknown"];
		}
		const typeName = checker.typeToString(type);

		if (type.flags & ts.TypeFlags.Object) {
			if (typeName.startsWith("Array<") || typeName.endsWith("[]")) {
				return ["array"];
			}
			return ["object"];
		}
		throw new Error(`${typeName} : ${type}`);
	}

	private getTypeAliasProperties(
		node: ts.TypeAliasDeclaration,
		checker: ts.TypeChecker,
	): PropertyInfoList[] {
		node.name.text;
		const type = node.type;
		if (ts.isUnionTypeNode(type)) {
			return type.types.flatMap((v) => {
				return [{ properties: this.getPropertiesOfType(v, checker) }];
			});
		}
		if (ts.isIntersectionTypeNode(type)) {
			return [
				{
					properties: type.types.flatMap((v) => {
						return this.getPropertiesOfType(v, checker);
					}),
				},
			];
		}
		if (ts.isTypeReferenceNode(type)) {
			if (ts.isIdentifier(type.typeName)) {
				if (type.typeName.text === "Omit") {
					return [{ properties: this.getOmittedProperties(type, checker) }];
				}
			}
			return [{ properties: this.getPropertiesOfType(type, checker) }];
		}
		throw new Error(`${type}`);
	}

	private getOmittedProperties(
		type: ts.TypeReferenceNode,
		checker: ts.TypeChecker,
	): PropertyInfo[] {
		const [targetType, omitKeys] = type.typeArguments as unknown as [
			ts.TypeNode,
			ts.TypeNode,
		];
		const targetProperties = this.getPropertiesOfType(targetType, checker);
		const omitPropertyNames = this.getOmitKeys(omitKeys, checker);

		const property_info_list = targetProperties.filter(
			(prop) => !omitPropertyNames.includes(prop.name),
		);

		return property_info_list;
	}

	private getOmitKeys(
		typeNode: ts.TypeNode,
		checker: ts.TypeChecker,
	): string[] {
		if (ts.isUnionTypeNode(typeNode)) {
			return typeNode.types.flatMap((v) => {
				return this.getOmitKeys(v, checker);
			});
		}
		if (ts.isLiteralTypeNode(typeNode)) {
			if (ts.isStringLiteral(typeNode.literal)) {
				return [typeNode.literal.text];
			}
		}
		throw new Error(`Unsupported ${typeNode}`);
	}

	private getPropertiesOfType(
		node: ts.TypeNode,
		checker: ts.TypeChecker,
	): PropertyInfo[] {
		const properties = new Map<string, PropertyInfo>();

		const collectProperties = (type: ts.Type) => {
			for (const baseType of type.getBaseTypes() ?? []) {
				collectProperties(baseType);
			}
			const props = type.getProperties();
			for (const prop of props) {
				const propType = checker.getTypeOfSymbolAtLocation(prop, node);

				const typeName = Array.from(
					new Set(this.extractTypes(propType, checker)),
				);
				const optional = !!(prop.flags & ts.SymbolFlags.Optional);
				properties.set(prop.getName(), {
					name: prop.getName(),
					type: typeName,
					optional,
				});
			}
		};
		const type = checker.getTypeAtLocation(node);
		collectProperties(type);

		return Array.from(properties.values());
	}
}

const c = new EntityCodeGenerator("./tsconfig.cjs.json");
c.visitAllFiles();
