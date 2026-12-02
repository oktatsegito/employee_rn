import { FlatList, StyleSheet, Text, View } from 'react-native'

const positions = {
    1: 'Fejlesztő',
    2: 'Designer',
}

const employees = [
    { id: 1, name: 'Erős István', city: 'Szeged', salary: 391, positionId: 1 },
    { id: 2, name: 'Táncos Ernő', city: 'Szeged', salary: 395, positionId: 1 },
    { id: 3, name: 'Szabó Tamás', city: 'Szeged', salary: 398, positionId: 2 },
]

const Body2 = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Dolgozók</Text>

            <FlatList
                data={employees}
                keyExtractor={(item) => String(item.id)}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <View style={styles.infoBlock}>
                            <Text style={styles.name}>{item.name}</Text>
                            <View style={styles.metaRow}>
                                <Text style={styles.position}>
                                    {positions[item.positionId] ?? `Pozíció #${item.positionId}`}
                                </Text>
                                <Text style={styles.dot}>•</Text>
                                <Text style={styles.city}>{item.city}</Text>
                            </View>
                        </View>

                        <View style={styles.salaryBox}>
                            <Text style={styles.salaryValue}>{item.salary}</Text>
                            <Text style={styles.salaryCurrency}>LC</Text>
                        </View>
                    </View>
                )}
            />
        </View>
    )
}

export default Body2

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'aliceblue',
        paddingTop: 24,
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: 'midnightblue',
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
        shadowColor: 'midnightblue',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    infoBlock: {
        gap: 4,
        flex: 1,
        paddingRight: 12,
    },
    name: {
        fontSize: 16,
        fontWeight: '700',
        color: 'black',
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    position: {
        fontSize: 13,
        fontWeight: '600',
        color: 'dodgerblue',
    },
    dot: {
        fontSize: 13,
        color: 'lightslategray',
    },
    city: {
        fontSize: 13,
        fontWeight: '500',
        color: 'darkslategray',
    },
    salaryBox: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 4,
        backgroundColor: 'aliceblue',
        borderWidth: 1,
        borderColor: 'lightblue',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 10,
    },
    salaryValue: {
        fontSize: 16,
        fontWeight: '700',
        color: 'mediumblue',
    },
    salaryCurrency: {
        fontSize: 12,
        fontWeight: '700',
        color: 'dodgerblue',
    },
})