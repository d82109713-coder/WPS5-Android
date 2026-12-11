import React, { useState } from 'react';
import { StatusBar, View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const games = [
  { name: 'ASTRO BOT', type: 'Aventura' },
  { name: 'GOD OF WAR', type: 'Ação' },
  { name: 'SPIDER-MAN', type: 'Aventura' },
  { name: 'HORIZON', type: 'Exploração' },
];

export default function App() {
  const [tab, setTab] = useState('Início');
  const [control, setControl] = useState(false);
  const tabs = ['Início', 'Biblioteca', 'Loja', 'Configurações'];
  return (
    <LinearGradient colors={['#07152d', '#101b36', '#050914']} style={s.root}>
      <StatusBar barStyle="light-content" />
      <View style={s.top}><Text style={s.logo}>WPS5</Text><Text style={s.status}>● ONLINE</Text><Text style={s.profile}>DAVID  ◉</Text></View>
      <View style={s.body}>
        <View style={s.side}>{tabs.map(t => <Pressable key={t} onPress={() => setTab(t)} style={[s.nav, tab === t && s.active]}><Text style={[s.navText, tab === t && s.activeText]}>{t}</Text></Pressable>)}</View>
        <ScrollView style={s.main} contentContainerStyle={{paddingBottom:32}}>
          <Text style={s.eyebrow}>BEM-VINDO DE VOLTA</Text>
          <Text style={s.heading}>{tab === 'Início' ? 'Seus jogos. Seu mundo.' : tab}</Text>
          {tab === 'Início' ? <><LinearGradient colors={['#155eaa','#283b78']} style={s.hero}><Text style={s.heroSmall}>CONTINUE JOGANDO</Text><Text style={s.heroTitle}>ASTRO BOT</Text><Text style={s.heroSub}>Uma nova aventura espera por você.</Text><Text style={s.play}>▶  JOGAR</Text></LinearGradient><Text style={s.section}>Recentemente jogados</Text></> : <Text style={s.section}>{tab === 'Biblioteca' ? 'Sua coleção' : tab === 'Loja' ? 'Descubra novos jogos' : 'Personalize sua experiência'}</Text>}
          {tab !== 'Configurações' && <View style={s.grid}>{games.map((g,i)=><View key={g.name} style={[s.game,{backgroundColor:['#254c78','#5b3038','#245e69','#63522d'][i]}]}><Text style={s.gameNo}>JOGO 0{i+1}</Text><Text style={s.gameName}>{g.name}</Text><Text style={s.gameType}>{g.type}</Text></View>)}</View>}
          {tab === 'Configurações' && <Text style={s.note}>Configurações e integrações serão adicionadas nas próximas versões.</Text>}
          <Pressable style={s.control} onPress={()=>setControl(!control)}><Text style={s.controlText}>{control ? 'FECHAR CENTRAL DE CONTROLE  ×' : 'ABRIR CENTRAL DE CONTROLE  ＋'}</Text></Pressable>
          {control && <View style={s.panel}><Text style={s.section}>Central de controle</Text><Text style={s.note}>Áudio  •  Conexão  •  Perfil  •  Energia</Text></View>}
          <Text style={s.footer}>WPS5 MOBILE • PROTÓTIPO INDEPENDENTE</Text>
        </ScrollView>
      </View>
    </LinearGradient>
  );
}
const s = StyleSheet.create({
 root:{flex:1}, top:{height:62,paddingHorizontal:22,flexDirection:'row',alignItems:'center',borderBottomWidth:1,borderColor:'#ffffff22'},logo:{color:'#fff',fontSize:25,fontWeight:'900',letterSpacing:2},status:{color:'#69e5b1',marginLeft:24,fontSize:10},profile:{color:'#dce7ff',marginLeft:'auto',fontSize:12},
 body:{flex:1,flexDirection:'row'},side:{width:112,paddingTop:24,paddingHorizontal:9,borderRightWidth:1,borderColor:'#ffffff18'},nav:{paddingVertical:13,paddingHorizontal:9,borderRadius:8,marginBottom:7},active:{backgroundColor:'#287bd966'},navText:{color:'#aab8d0',fontSize:12},activeText:{color:'#fff',fontWeight:'700'},main:{flex:1,padding:22},eyebrow:{color:'#6ea9ed',fontSize:10,letterSpacing:2},heading:{color:'#fff',fontSize:27,fontWeight:'800',marginTop:7,marginBottom:20},hero:{padding:22,borderRadius:16,minHeight:170,justifyContent:'center'},heroSmall:{color:'#c3d9ff',fontSize:10,letterSpacing:2},heroTitle:{color:'#fff',fontSize:30,fontWeight:'900',marginTop:8},heroSub:{color:'#d6e4ff',fontSize:12,marginTop:4},play:{color:'#fff',fontWeight:'800',marginTop:16,fontSize:12},section:{color:'#fff',fontSize:17,fontWeight:'700',marginTop:22,marginBottom:12},grid:{flexDirection:'row',flexWrap:'wrap',gap:10},game:{width:'48%',minHeight:112,borderRadius:12,padding:13,justifyContent:'flex-end'},gameNo:{color:'#ffffff99',fontSize:9,marginBottom:8},gameName:{color:'#fff',fontWeight:'900',fontSize:14},gameType:{color:'#ffffffbb',fontSize:10,marginTop:3},control:{marginTop:22,padding:14,borderWidth:1,borderColor:'#5c80b8',borderRadius:10},controlText:{color:'#dceaff',fontSize:11,fontWeight:'700',textAlign:'center'},panel:{padding:14,backgroundColor:'#ffffff12',borderRadius:10},note:{color:'#b9c7dc',fontSize:12,lineHeight:20},footer:{color:'#60718d',fontSize:9,marginTop:26,textAlign:'center'}
});
