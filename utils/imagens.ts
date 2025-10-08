import * as ImagePicker from 'expo-image-picker'


export async function pickImage(): Promise<string | undefined> {
const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.8 })
if (!res.canceled && res.assets?.length) return res.assets[0].uri
}