import { FlatList, StyleSheet, Text, View } from 'react-native'

const employees = [
    { id: 1, name: 'Erős István', city: 'Szeged' },
    { id: 2, name: 'Táncos Ernő', city: 'Szeged' },
    { id: 3, name: 'Szabó Tamás', city: 'Szeged' },
]

const Body = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Dolgozók</Text>

            <FlatList 
                data={employees}
                renderItem={({item}) => (
                    <View style={styles.item}>
                        <Text style={styles.text}>{item.name}</Text>
                        <Text style={styles.text}>{item.city}</Text>
                    </View>
                )}
            />
        </View>
    )
}

export default Body

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'green',
        width: '100%',
    },
    item: {
        flexDirection: 'row',
        borderColor: 'brown',
        borderStyle: 'solid',
        borderWidth: 1,
        margin: 5,
    },
    text: {
        padding: 10,
        fontSize: 22,
        color: 'white',
    },
})