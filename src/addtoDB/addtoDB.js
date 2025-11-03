import { toast } from "react-toastify"

const getStoreBook = ()=> {
    const storeBookSTR = localStorage.getItem('readList')

    if(storeBookSTR){
      const storeBookSTRData = JSON.parse(storeBookSTR)
      return storeBookSTRData
    }
    else{
        return []
    }
}


const addStoreBook = id => {

    const storeBookData = getStoreBook()

    if(storeBookData.includes(id)){
        toast('Already exit this book')
    }
    else{
        storeBookData.push(id)

        const data = JSON.stringify(storeBookData)
        localStorage.setItem("readList", data)
    }
}


export {addStoreBook , getStoreBook}