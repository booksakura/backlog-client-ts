export class BacklogResponseFile {
    options;
    constructor(options) {
        this.options = options;
    }
    text() {
        return this.options.response.text();
    }
    json() {
        return this.options.response.json();
    }
    blob() {
        return this.options.response.blob();
    }
    arrayBuffer() {
        return this.options.response.arrayBuffer();
    }
}
//# sourceMappingURL=BacklogResponseFile.js.map