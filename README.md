# WPS5 Mobile — protótipo Android

Este é um **protótipo independente** de interface inspirado no projeto WPS5. Não é uma conversão oficial do aplicativo de PC e não inclui os recursos Windows.

## O que já existe
- Interface horizontal com navegação lateral
- Abas Início, Biblioteca, Loja demonstrativa e Configurações
- Cartões de jogos ilustrativos
- Central de controle demonstrativa
- Alternadores de som e animações (estado visual)
- Feedback tátil ao navegar

## O que ainda não existe
- Detecção/abertura de jogos Android instalados
- Integração com Steam, PlayStation Network ou lojas
- Biblioteca real, capas/metadados online e sincronização
- Perfil online, troféus, saves e widgets reais
- Testes em aparelhos físicos

## Como gerar APK
O projeto usa Expo e o perfil `preview` do EAS está configurado para gerar APK. É necessário ter uma conta Expo, autorizar o projeto e iniciar uma compilação EAS a partir de um ambiente com Node.js/EAS CLI.

Comando de compilação:
`eas build --platform android --profile preview`

Este pacote é código-fonte; **não é um APK compilado**. A interface é uma primeira base para continuarmos o desenvolvimento.
