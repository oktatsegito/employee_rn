import { FlatList, StyleSheet, Text, View } from 'react-native'

const employees = [
    { id: 1, name: 'Erős István', city: 'Szeged', salary: 391, positionId: 1 },
    { id: 2, name: 'Táncos Ernő', city: 'Szeged', salary: 395, positionId: 1  },
    { id: 3, name: 'Szabó Tamás', city: 'Szeged', salary: 398, positionId: 2  },
]

const Body = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Dolgozók</Text>

            <FlatList
                data={employees}
                keyExtractor={(item) => String(item.id)}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.city}>{item.city}</Text>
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
        backgroundColor: '#F4F6F9',
        paddingTop: 24,
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 16,
    },
    listContent: {
        paddingBottom: 24,
        gap: 12,
    },
    item: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // iOS árnyék
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        // Android árnyék
        elevation: 2,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#0F172A',
    },
    city: {
        fontSize: 14,
        fontWeight: '500',
        color: '#475569',
        backgroundColor: '#F1F5F9',
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 999,
    },
})