import {Tabs} from 'expo-router';
import { TabBarIcon } from 'expo-router/build/react-navigation/bottom-tabs/views/TabBarIcon.js';

import { MaterialCommunityIcons,Entypo,Feather } from '@expo/vector-icons';

export default function TabsLayout(){
    return (
       <Tabs>
        <Tabs.Screen name='index'
        options={{
            title:'Home',
            headerShown:false,
            tabBarIcon:({color}) => ( <Entypo name="home" size={24} color={color} /> 
            )
        
        }}
        />

       
         
        <Tabs.Screen name='friends'
        options={{
            title:'Friends',
            tabBarIcon:({color}) => ( 
            <Feather name="users" size={24} color={color} />
            )
        
        }}
        />
         <Tabs.Screen name='newPost'
        options={{
            title:'New post',
            tabBarIcon:({color}) => ( 
            <Feather name="plus-square" size={24} color={color} />
            )
        
        }}
        />
         <Tabs.Screen name='inbox'
        options={{
            title:'Inbox',
            tabBarIcon:({color}) => ( 
            <MaterialCommunityIcons name="message-minus-outline" size={24} color={color} />
            )
        
        }}
        />
       <Tabs.Screen name='profile'
        options={{
            title:'Profile',
            tabBarIcon:({color}) => ( 
            <Feather name="user" size={24} color={color} />
            )
        
        }}
        />
       </Tabs>

    )
}