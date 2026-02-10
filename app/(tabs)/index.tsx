import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"
type Book = {
    id: string,
    name: string,
    price: string
}

export default function Home() {

    const [allBook, setAllbook] = useState<Book[]>([])

    useEffect(() => {
        loadBook()
    }, [allBook])

    async function loadBook() {
        const data = await AsyncStorage.getItem("book")
        if (data !== null) {
            setAllbook(JSON.parse(data))
        }
    }

    async function removeBook(id: string) {
        const newBook = allBook.filter((_, i) => _.id != id)
        await AsyncStorage.setItem("book", JSON.stringify(newBook))
        setAllbook(newBook)
    }

    return (
        <View style={{ padding: 20, backgroundColor: '#99CCFF', height: '100%' }}>
            <FlatList
                data={allBook}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View>
                        <Text style={{ fontSize: 20}}>รหัส</Text>
                        <Text style={{ marginBottom: 20,backgroundColor: 'white', height: 40, borderRadius: 15, justifyContent: "center", alignItems: "center"}}> {item.id}</Text>
                        <Text style={{ fontSize: 20 }}>เรื่อง</Text>
                        <Text style={{ marginBottom: 20, backgroundColor: 'white', height: 100, borderRadius: 15, justifyContent: "center", alignItems: "center" }}> {item.name}</Text>
                        <Text style={{ fontSize: 20 }}>ราคา</Text>
                        <Text style={{ marginBottom: 20, backgroundColor: 'white', height: 40, borderRadius: 15, justifyContent: "center", alignItems: "center" }}> {item.price}</Text>
                        <TouchableOpacity onPress={() => removeBook(item.id)}>
                            <Text style={{ color: 'black', backgroundColor: 'white', width: 40, borderRadius: 15 }}>ลบ</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />

        </View>
    )
}