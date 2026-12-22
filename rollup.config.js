export default {
  input: 'domassist.js',
  output: [
    { file: 'dist/domassist.js', format: 'es' },
    { file: 'dist/domassist.cjs', format: 'cjs', exports: 'named' }
  ]
};
