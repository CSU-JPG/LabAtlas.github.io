const LABATLAS_MEDIA_ROOT = 'https://huggingface.co/datasets/yumingfu/labatlas_page_media/resolve/main/';
function atlasMedia(path) {
  return LABATLAS_MEDIA_ROOT + path;
}
document.documentElement.style.setProperty('--atlas-tiles', 'url("' + atlasMedia('atlas-tiles.webp') + '")');
