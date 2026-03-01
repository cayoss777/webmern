function getFilePath(file) {
  const filePath = file.path;

  // Dividir la ruta por "/" o "\" para soportar Windows y Linux
  const fileSplit = filePath.split(/[/\\]/);

  // Tomar solo el nombre del archivo
  const fileName = fileSplit[fileSplit.length - 1];

  // Anteponer "avatar/" al nombre
  return `avatar/${fileName}`;
}

module.exports = { 
    getFilePath 
};
