import * as ts from "typescript";
import type {
	MetadataJsonPropertyInfo,
	MetadataJsonTypeInfo,
} from "../src/_metadata/MetadataJson";

export interface EntityCodeGeneratorInfo {
	readonly file_path: string;
	readonly type_name: string;
	readonly type_info_list: MetadataJsonTypeInfo[];
}

type MetadataJsonPropertyInfoType = MetadataJsonPropertyInfo["types"][number];

export class EntityCodeGenerator {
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

	public visitAllFiles(): EntityCodeGeneratorInfo[] {
		const list: EntityCodeGeneratorInfo[] = [];
		const visit = (node: ts.Node, sourceFile: ts.SourceFile) => {
			const info = this.visit(node, sourceFile);
			if (info) {
				if (info.type_info_list.length === 0) {
					throw new Error(
						`Unsupported ${sourceFile.fileName} : ${node.getText()}`,
					);
				}
				list.push(info);
			}
			if (info !== false) {
				ts.forEachChild(node, (n: ts.Node) => {
					visit(n, sourceFile);
				});
			}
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

		return list;
	}

	private isTargetFile(fileName: string): boolean {
		return fileName.startsWith(`${process.cwd()}/src/entities`);
	}

	private visit(
		node: ts.Node,
		sourceFile: ts.SourceFile,
	): EntityCodeGeneratorInfo | null | false {
		if (!this.isExported(node)) {
			// Skip nodes that are not exported
			return false;
		}
		if (ts.isInterfaceDeclaration(node)) {
			//
			return {
				file_path: sourceFile.fileName,
				type_name: node.name.text,
				type_info_list: [
					{ properties: this.getInterfaceProperties(node, this.checker) },
				],
			};
		}
		if (ts.isTypeAliasDeclaration(node)) {
			//
			return {
				file_path: sourceFile.fileName,
				type_name: node.name.text,
				type_info_list: this.getTypeAliasProperties(node, this.checker),
			};
		}
		return null;
	}

	isExported(node: ts.Node): boolean {
		if (ts.isDeclarationStatement(node)) {
			return (
				(ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export) !== 0
			);
		}
		return true;
	}

	private getInterfaceProperties(
		node: ts.InterfaceDeclaration,
		checker: ts.TypeChecker,
	): MetadataJsonPropertyInfo[] {
		const properties = new Map<string, MetadataJsonPropertyInfo>();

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
				if (typeName.length === 0) {
					throw new Error(`Unsupported ${prop.getName()}`);
				}
				properties.set(prop.getName(), {
					name: prop.getName(),
					types: typeName,
					optional,
				});
			}
		};
		const type = checker.getTypeAtLocation(node);
		collectProperties(type);

		if (properties.size === 0) {
			throw new Error(`Unsupported ${node.getText()}`);
		}

		return Array.from(properties.values());
	}

	private extractTypes(
		type: ts.Type,
		checker: ts.TypeChecker,
	): MetadataJsonPropertyInfoType[] {
		if (type.isUnion()) {
			return type.types.flatMap((t) => this.classifyType(t, checker));
		}
		return this.classifyType(type, checker);
	}

	private classifyType(
		type: ts.Type,
		checker: ts.TypeChecker,
	): MetadataJsonPropertyInfoType[] {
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
		throw new Error(`Unsupported ${typeName} : ${type}`);
	}

	private getTypeAliasProperties(
		node: ts.TypeAliasDeclaration,
		checker: ts.TypeChecker,
	): MetadataJsonTypeInfo[] {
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
		throw new Error(`Unsupported ${type}`);
	}

	private getOmittedProperties(
		type: ts.TypeReferenceNode,
		checker: ts.TypeChecker,
	): MetadataJsonPropertyInfo[] {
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
	): MetadataJsonPropertyInfo[] {
		const properties = new Map<string, MetadataJsonPropertyInfo>();

		const collectProperties = (type: ts.Type) => {
			for (const baseType of type.getBaseTypes() ?? []) {
				collectProperties(baseType);
			}
			const props = type.getProperties();
			for (const prop of props) {
				const propType = checker.getTypeOfSymbolAtLocation(prop, node);

				const typeNames = Array.from(
					new Set(this.extractTypes(propType, checker)),
				);

				const optional = !!(prop.flags & ts.SymbolFlags.Optional);
				properties.set(prop.getName(), {
					name: prop.getName(),
					types: typeNames,
					optional,
				});
			}
		};
		const type = checker.getTypeAtLocation(node);
		collectProperties(type);

		if (properties.size === 0) {
			throw new Error(`Unsupported ${node.getText()}`);
		}

		return Array.from(properties.values());
	}
}
