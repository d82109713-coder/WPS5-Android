import React from 'react';

/**
 * O overlay flutuante do WPS5 depende do shell Electron/Windows
 * (captura do jogo, retorno ao launcher e eventos da janela).
 * Android não possui esse shell; não carregar a implementação desktop
 * evita importar e montar serviços que não existem no app nativo.
 *
 * A navegação e os controles Android permanecem no launcher principal.
 */
export default function OverlayScreen() {
  return null;
}
