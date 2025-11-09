import { StatusBar } from "expo-status-bar";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { useEffect } from "react";
import { Button, StyleSheet, View } from "react-native";
import { AccessToken, GraphRequest, LoginButton, Settings } from "react-native-fbsdk-next";

export default function Facebook(){
    console.log('====> enter to handleLoginButtonPressed 2');
    useEffect(
        ()=>{
            const requestTracking = async () => {
                const {status} = await requestTrackingPermissionsAsync
                console.log('====> enter to handleLoginButtonPressed 4');

                Settings.initializeSDK()
                console.log('====> enter to handleLoginButtonPressed 5');

                if (status === "granted"){
                    console.log('====> enter to handleLoginButtonPressed 6');

                    await Settings.setAdvertiserTrackingEnabled(true)
                    console.log('====> enter to handleLoginButtonPressed 7');


                }
            }
            requestTracking()

    }, [])
    const getData = () => {
        const infoRequest = new GraphRequest("/me", null, (error, result) => {
            console.log(error || result)
        })
        new GraphRequestManager().addRequest(infoRequest).start()
    }
    console.log('====> enter to handleLoginButtonPressed 3');

    return (
        <View style = {styles.container}>
            <LoginButton
                onLogoutFinished={() => console.log("Logged out")}
                onLoginFinished={(error , data) =>
                { console.log(error || data)
                AccessToken.getCurrentAccessToken().then((data) => console.log(data))
                }
                }
            />
            <Button title="Get Data" onPress={getData}/>
            <StatusBar style="auto"/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center'
    }
})