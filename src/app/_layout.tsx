import { DarkTheme,ThemeProvider } from "expo-router"
import { Stack } from "expo-router"




export default function RootLayout(){

    const myTheme = {
       ...DarkTheme,
       colors:{
        ...DarkTheme.colors,
        primary:'white',

       }

    }
    return(
        <ThemeProvider value={myTheme}>

       
        <Stack screenOptions={{headerShown:false}}/>
          </ThemeProvider>

    )
}