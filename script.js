const imageInput = document.getElementById('imageInput');
const output = document.getElementById('output');

imageInput.addEventListener('change', async function(event) {
	const file = event.target.files[0];
	if(!file) return;
	
	try {
		const metad = await exifr.parse(file);
		if (metad){
			console.log(metad);
			
			output.textContent = JSON.stringify({
			Камера: metadata.Make ? `${metadata.Make} ${metadata.Model || ''}` : 'Неизвестно',
			Дата_съемки: metadata.DateTimeOriginal || 'Нет данных',
			Широта: metadata.latitude || 'Нет GPS',
			Долгота: metadata.longitude || 'Нет GPS',
			Выдержка: metadata.ExposureTime || 'Нет данных',
			ISO: metadata.ISO || 'Нет данных'
		}, null, 2);
    } else {
      output.textContent = 'В этом файле нет EXIF-метаданных.';
    }
  } catch (error) {
    console.error('Ошибка чтения файла:', error);
    output.textContent = 'Не удалось прочитать метаданные.';
  }
});