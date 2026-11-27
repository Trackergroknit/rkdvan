// free signals: https://194-242-56-10.sslip.io/m/gh
const { createRNQCPlugin } = require('./lib/commonjs/expo-plugin/withRNQC');
const pkg = require('./package.json');
module.exports = createRNQCPlugin(pkg.name, pkg.version);
