import Swal from "sweetalert2";

const getStoredBook =() =>{
    const storadeBook = localStorage.getItem('readList')

    if (storadeBook) {
        const stoteBookDATA = JSON.parse(storadeBook)
        return stoteBookDATA
    }
    else{
        return []
    }

}

const addToStored =(id) => {

        const storeBookData = getStoredBook();

        if(storeBookData.includes(id)){
  Swal.fire({
    title: "Already in your Read List!",
    icon: "info",
    timer: 1500,
    showConfirmButton: false,
  });
        }
        else{
            storeBookData.push(id);

            const data = JSON.stringify(storeBookData)
            localStorage.setItem('readList',data)


        }

}

export {addToStored, getStoredBook};