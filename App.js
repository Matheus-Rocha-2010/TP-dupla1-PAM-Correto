import * as React from 'react'; 
import { View, Text, Button, StyleSheet, ImageBackground, Image } from 'react-native'; 
 
import { NavigationContainer } from '@react-navigation/native'; 
import { createNativeStackNavigator } from 
'@react-navigation/native-stack'; 
 
const Stack = createNativeStackNavigator(); 

 
function Tela1({ navigation }) {
  return (
    <ImageBackground
      source={{ uri: 'https://i.pinimg.com/736x/99/03/83/9903835971ebcc5227ce1e4964ab2392.jpg' }}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text style={styles.text}>Cardápio</Text>

        <View style={styles.row}>
          <View style={styles.botao}>
            <Button
              title="Doces"
              
              onPress={() => navigation.navigate('Tela2')}
              
            />
          </View>

          <View style={styles.botao}>
            <Button
              title="Salgados"
              onPress={() => navigation.navigate('Tela3')}
              
            />
            <View style={[styles.botao, { marginTop: 20 }]}>
  <Button
    title="Bebidas"
    onPress={() => navigation.navigate('Tela4')}
  />
</View>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}
 
function Tela2({ navigation }) {
  return (
    <ImageBackground
      source={{ uri: 'https://i.pinimg.com/736x/99/03/83/9903835971ebcc5227ce1e4964ab2392.jpg' }}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text style={styles.text}>Doces</Text>

        <View style={styles.row}>
          <View style={styles.botao}>
  <Button title="Brigadeiro" />

  <Text style={{
    color: 'white',
    marginLeft: 40
  }}>
    R$ 4,00
  </Text>
  <Image
    source={{ uri: 'https://static.itdg.com.br/images/640-360/a373f494abb2c3360b9966f5abe130e2/brigadeiro-.jpg' }}
    style={{ width: 120, height: 120, marginLeft: 10, marginTop: -5}}
    
   
    resizeMode="contain"
  />
</View>

          <View style={styles.botao}>
            <Button
              title="Bolo"
              
            />
            <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 20,00
  </Text>

  <Image 
    source={{ uri: 'https://cdn.shoppub.io/cdn-cgi/image/w=1000,h=1000,q=80,f=auto/beirario/media/uploads/produtos/foto/xrwupuqt/file.jpg' }}
    style={{ width: 80, height: 120, marginLeft: 40, marginTop: -5}}
    resizeMode="contain"
  />
          </View>
        </View>

        <View style={[styles.botao, { position: 'absolute', top: 550, left: 144 }]}>
  <Button title="Sorvete" />

  <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 7,00
  </Text>

  <Image 
    source={{ uri: 'https://www.mrmixbrasil.com.br/arquivos-upload/produtos/casquinha-de-chocolate-05022021111624517024.png' }}
    style={{ width: 120, height: 100 }}
    resizeMode="contain"
  />
</View>


        <View style={[styles.botao, { position: 'absolute', top: 427, left: 144 }]}>
  <Button title="Brownie" />
  <Text style={{
  color: 'white',
  marginLeft: 50
}}>
  R$ 15,00
</Text>
  
 
 <Image 
    source={{ uri: 'https://www.estadao.com.br/resizer/v2/RFCDNG3RXBC5NNG35LITHDRSEM.jpg?quality=80&auth=a4c678e2f2670e6ad06c3ef36ae04f071dadad176a85a7db3663de88538d5c34&width=720&height=410&focal=446,324' }}
    style={{ width: 80, height: 60, marginLeft: 40, marginTop: 0}}
    resizeMode="contain"
  />
</View>

  <View style={[styles.botao, { position: 'absolute', top: 427, left: 304 }]}>
  <Button title="Açaí" />
  <Text style={{
  color: 'white',
  marginLeft: 50
}}>
  R$ 12,00
</Text>
  
 
 <Image 
    source={{ uri: 'https://soubh.uai.com.br/wp-content/uploads/2025/02/Acai-Bom-Gosto-capa-860x1266.jpg' }}
    style={{ width: 80, height: 60, marginLeft: 40, marginTop: 0}}
    resizeMode="contain"
  />
 
</View>

 <View style={[styles.botao, { position: 'absolute', top: 550, left: 304 }]}>
  <Button title="Pudim" />
  
  <Text style={{
  color: 'white',
  marginLeft: 50
}}>
  R$ 10,00
</Text>
  
 
 <Image source={{ uri: 'https://s2-receitas.glbimg.com/jK-kMTPr3Yzex9P93zqt4DSsFXo=/0x0:1366x768/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_1f540e0b94d8437dbbc39d567a1dee68/internal_photos/bs/2023/z/0/RsipkzTEu0Y1PGiavCpA/pudim-de-leite-condensado.jpg' }} style={styles.img}/>
</View>

        <View style={{ marginTop: 20 }}>
        </View>
      </View>
    </ImageBackground>
  );
}
 
function Tela3({ navigation }) {
  return (
    <ImageBackground
      source={{ uri: 'https://i.pinimg.com/736x/99/03/83/9903835971ebcc5227ce1e4964ab2392.jpg' }}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text style={styles.text}>Salgados</Text>

        <View style={styles.row}>
          <View style={styles.botao}>
            <Button title="Coxinha" />
            <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 18,00
  </Text>

  <Image 
    source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCr-rn63W1KTqM8vNqmOKToewRg2KU2UYJCqRzXEzoFUiroiNg5xC6biW-1OHQvkvu4pzCj0WG3HWxzU2sRW9X7-5-Scen0AiQkvoU7tsEew&s=10' }}
    style={{ width: 80, height: 120, marginLeft: 40, marginTop: -5}}
    resizeMode="contain"
  />
          </View>

          <View style={styles.botao}>
            <Button title="Esfirra" />
            <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 12,00
  </Text>

  <Image 
    source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPPBLab0FNK-RZq2SbNxrgqEc7Jykj3Kw4RCYMiaBf6vc8Kp3DNc_MihWs0Wc0YqD7YuIejkojMesqkxKGYcYPKTbSv9VCgI6rsa8yCfJJ&s=10' }}
    style={{ width: 80, height: 120, marginLeft: 40, marginTop: -5}}
    resizeMode="contain"
  />
            
          </View>
        </View>

       
        <View style={[styles.botao, { position: 'absolute', top: 445, left: 144 }]}>
          <Button title="Kibe" />
          <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 9,00
  </Text>

  <Image 
    source={{ uri: 'https://receitaskidelicia.com.br/wp-content/uploads/2025/06/kibe-frito-1024x576.jpg' }}
    style={{ width: 80, height: 120, marginLeft: 40, marginTop: -35}}
    resizeMode="contain"
  />
        </View>

        <View style={[styles.botao, { position: 'absolute', top: 445, left: 304 }]}>
          <Button title="Pastel" />
          <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 12,00
  </Text>

  <Image 
    source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBneod1w_iN8ePV1iZvdvaHX643no9JE0DbfP8gRNgq568ZhrXovUSYd0zTA38MlBTVc54Dx0gUyKyu6hKrz5GFQZmUkpnIdTVpYrVTvfP&s=10' }}
    style={{ width: 80, height: 120, marginLeft: 40, marginTop: -35}}
    resizeMode="contain"
  />
        </View>

        <View style={[styles.botao, { position: 'absolute', top: 550, left: 144 }]}>
          <Button title="Empada" />
          <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 19,00
  </Text>

  <Image 
    source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiOp3tDMh8S-XFaUtykieRjgoT2orEuHg0XNWRgKmbcXjbxswIj-hzVcJ-SoZGHDbqRK4qT46AnAoJ8iVR6dF0ooFwjPDONyq8lc1HdqPkeA&s=10' }}
    style={{ width: 80, height: 120, marginLeft: 40, marginTop: -5}}
    resizeMode="contain"
  />
        </View>

        <View style={[styles.botao, { position: 'absolute', top: 550, left: 304 }]}>
          <Button title="Pão de Queijo" />
          <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 14,00
  </Text>

  <Image 
    source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlKUTYvlh_z5YXoACx9PN-to7cf4eJU1mH-WAW7HLajZ4nXzDKW8ZKuNS5buR2UCkFQNpksrUuf9z0XpxY6PkztMchmiCdKV2Dj_6RnDDN&s=10' }}
    style={{ width: 80, height: 120, marginLeft: 40, marginTop: -5}}
    resizeMode="contain"
  />
        </View>
      
      
      </View>
    </ImageBackground>
    
  );
}
function Tela4() {
  return (
    <ImageBackground
      source={{ uri: 'https://i.pinimg.com/736x/99/03/83/9903835971ebcc5227ce1e4964ab2392.jpg' }}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text style={styles.text}>Bebidas</Text>

        <View style={styles.row}>
          <View style={styles.botao}>
            <Button title="Coca-Cola" />
            <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 12,00
  </Text>

  <Image 
    source={{ uri: 'https://cdn.awsli.com.br/2500x2500/1358/1358824/produto/363351071/08c72e4e59afe9d3763361821b5c7d80-lrz972g1yk.jpg' }}
    style={{ width: 80, height: 120, marginLeft: 40, marginTop: -5}}
    resizeMode="contain"
  />
          </View>

          <View style={styles.botao}>
            <Button title="Suco" />
            <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 5,00
  </Text>

  <Image 
    source={{ uri: 'https://www.samsclub.com.br/blog/wp-content/uploads/2024/01/Vidro-do-suco-de-laranja-colocado-num-copo-sobre-madeira.jpg' }}
    style={{ width: 80, height: 120, marginLeft: 40, marginTop: -15}}
    resizeMode="contain"
  />
          </View>
        </View>

        <View style={[styles.botao, { position: 'absolute', top: 445, left: 144 }]}>
          <Button title="Água" />
          <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 7,00
  </Text>

  <Image 
    source={{ uri: 'https://www.imigrantesbebidas.com.br/img/bebida/images/products/full/2893-agua-mineral-crystal-sem-gas-500ml.jpg?fm=webp&s=f156ef66541babc3934460f9f2b38a69' }}
    style={{ width: 70, height: 50, marginLeft: 40, marginTop: 0}}
    resizeMode="contain"
  />
        </View>

        <View style={[styles.botao, { position: 'absolute', top: 445, left: 304 }]}>
          <Button title="Café" />
          <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 13,00
  </Text>

  <Image 
    source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTck5dilSNopqyTNxJq55216BLEaceaC6pjXhLLIkk995liPggHnqxzHYWQl-EutbVbRCuwqd-TDUXjbv7O6moLXXuATIql1dVEU6QLQgCN&s=10' }}
    style={{ width: 80, height: 120, marginLeft: 40, marginTop: -35}}
    resizeMode="contain"
  />
        </View>

        <View style={[styles.botao, { position: 'absolute', top: 550, left: 144 }]}>
          <Button title="Chá" />
          <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 17,00
  </Text>

  <Image 
    source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqo-gNckXLl_4ja4R7tF6bV4erEs3my3n_Jq2T6XjFOkH_-1JyAnBBDk06hvv4__WEyuZopuiIrdIByEDIfRdStiZDaOkKjRRFUaaQwwUR&s=10' }}
    style={{ width: 80, height: 120, marginLeft: 40, marginTop: -5}}
    resizeMode="contain"
  />
        </View>

        <View style={[styles.botao, { position: 'absolute', top: 550, left: 304 }]}>
          <Button title="Energético" />
          <Text style={{
    color: 'white',
    marginLeft: 50
  }}>
    R$ 17,00
  </Text>

  <Image 
    source={{ uri: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSRiFGIQpDhgpJ2m6_wUn7nq90q3KfD_-fRQGBnH-AcbVDowhVq7Urm0UPjuS2B-v0cCDNTvIwks1JpiFwNTnIxFu1o7RaRdHLLRzwDbxUugKtv6KUJOMkm' }}
    style={{ width: 60, height: 120, marginLeft: 40, marginTop: -5}}
    resizeMode="contain"
  />
        </View>

      </View>
    </ImageBackground>
  );
}

 
export default function App() { 
  return ( 
    <NavigationContainer> 
<Stack.Navigator
  initialRouteName="Tela1"
  screenOptions={{
    headerTransparent: true, 
    headerTintColor: 'black',
    headerTitle: '',
    headerShadowVisible: false,
  }}
>
      
        <Stack.Screen name="Tela1" component={Tela1} /> 
        <Stack.Screen name="Tela2" component={Tela2} /> 
        <Stack.Screen name="Tela3" component={Tela3} /> 
        <Stack.Screen name="Tela4" component={Tela4} /> 
      </Stack.Navigator> 
    </NavigationContainer> 
  ); 
} 
 
const styles = StyleSheet.create({ 
 
  row: {
  flexDirection: 'row',
  gap: 10, 
},

botao: {
  width: 150,
  height: 480,
borderWidth: 0,      
  borderColor: 'black' 
  
  
},

background: {
  flex: 1,
},

overlay: {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
},

  
  text: { 
    fontSize: 58, 
    marginBottom: 100, 
    color: 'white'
    
  }, 
  img: {
  width: 145,
  height: 100,
  marginBottom: 10,
},
});