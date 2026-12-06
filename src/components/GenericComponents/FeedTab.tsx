import { View, Text,TouchableOpacity ,StyleSheet} from "react-native";

type FeedTabProps = {
    title: string;
    setActiveTab: (tab: string) => void;
    activeTab: string;
}


export default function FeedTab({ title, setActiveTab, activeTab }: FeedTabProps){
    return (
        <TouchableOpacity style={styles.tabContainer}>
       
            <Text style={styles.tabText}>{title}</Text>
       
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    tabContainer: {
        
    },
    tabText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'grey'
    }
})