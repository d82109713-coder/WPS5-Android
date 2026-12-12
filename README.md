# WPS5 Android

Adaptação independente para Android do projeto WPS5, cuja base original está em https://github.com/angelvc25/WPS5.

O projeto original é licenciado sob **AGPL-3.0**. Esta adaptação deve preservar os avisos de autoria e publicar as modificações sob os termos aplicáveis da licença. Não é um produto oficial nem afiliado à Sony.

## Objetivo

Portar o conjunto de recursos do WPS5 para Android, reaproveitando os componentes React Native/Expo e os recursos visuais e sonoros compatíveis. Integrações exclusivas do Windows serão substituídas por equivalentes Android quando tecnicamente possível.

A matriz de recursos, dependências e limitações está em [PORTING_MATRIX.md](./PORTING_MATRIX.md).

## Ambiente

- Expo SDK 54
- React Native 0.81
- React 19
- EAS Build para gerar APK de teste

## Desenvolvimento

```bash
npm install
npx expo start
```

Para gerar um APK de teste:

```bash
eas build --platform android --profile preview
```

## Limites da plataforma

Android não executa arquivos Windows `.exe`. Descoberta ampla de aplicativos, integração com controles, mídia em segundo plano e instalação de APK dependem de APIs/permissões específicas do Android. O instalador do sistema será usado para confirmar instalações.

O tamanho do APK não é critério de paridade: o pacote Android usa runtime e bibliotecas diferentes do instalador Windows. O critério é implementar e testar cada recurso previsto, conforme a matriz.
