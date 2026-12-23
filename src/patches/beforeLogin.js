const { ForgeClient } = require("@tryforge/forgescript");
const original = ForgeClient.prototype.login;

ForgeClient.prototype.login = async function (token) {
    if (this.options.extensions) {
        for (const extension of this.options.extensions) await extension.beforeLogin?.(this);
    }
    return original.call(this, token);
};
