# WPS5 Android — matriz de portabilidade

Base de referência: https://github.com/angelvc25/WPS5 (AGPL-3.0).
Esta adaptação é independente. Preservar avisos de copyright e disponibilizar alterações sob os termos da AGPL-3.0.

## Estratégia

Portar a aplicação React Native/Expo do original, não reconstruir uma interface fictícia. Manter os componentes e serviços que já são multiplataforma; substituir apenas integrações que dependem do Electron/Windows por implementações Android nativas ou equivalentes.

## Inventário do original

| Área | Base identificada | Plano Android |
|---|---|---|
| Home / navegação | `frontend/app/(tabs)/index.tsx` | Portar layout, foco, carrosséis e navegação |
| Shell, inicialização e perfis | `frontend/app/_layout.tsx`, `UserSelectScreen.tsx`, contextos | Adaptar armazenamento, ciclo de vida e seleção de usuário |
| Widgets | `WelcomeWidgets.tsx`, `WidgetEditPanel.tsx` | Portar widgets compatíveis; substituir fontes Windows |
| Biblioteca | `useLibrary.ts`, `LibraryGrid.tsx` | Descobrir apps Android, ícones, abrir apps e manter coleções |
| Configurações e temas | `SettingsView.tsx`, `ThemeSettingsView.tsx` | Portar preferências, temas, idioma, acessibilidade e mídia |
| Controle Bluetooth | `useGamepadInput.ts`, serviço de gamepad | Mapear controles Android; validar em controle físico |
| Áudio e vídeo | `soundService.ts`, componentes de mídia | Usar expo-audio/expo-video e ciclo de vida Android |
| Perfis e dados | contextos e serviços de perfil | Persistência local segura e separação por perfil |
| Loja, notícias e metadados | serviços Steam/PlayStation | Manter APIs compatíveis; tratar autenticação e limites |
| Troféus e conquistas | serviços online e watcher | Portar integrações web; substituir leitores locais Windows |
| Integração de sistema | Electron, HID, sessões de mídia Windows | Implementação Android específica; sem executar EXE |

## Bloqueios conhecidos

- `node-hid`, `win-media-control`, `windows-media-sessions` e código Electron não entram no APK.
- O Android não executa programas Windows (.exe).
- A descoberta de todos os aplicativos instalados exige implementação nativa Android e respeito às regras de visibilidade de pacotes.
- Instalação de APK deve passar pelo instalador do próprio Android.
- Recursos online dependem das APIs e credenciais correspondentes; não serão simulados como se estivessem conectados.

## Critério de conclusão

Cada linha da matriz precisa ter implementação Android, tratamento de permissões/erros e teste em aparelho real. A existência de uma tela ou botão, isoladamente, não conta como recurso concluído.
