const URL = 'https://find-a-coach-e6fed-default-rtdb.firebaseio.com/professions.json';
// export default async function getAllProfessions() {
//      const response = await fetch(
//     'https://find-a-coach-e6fed-default-rtdb.firebaseio.com/professions.json'
//   );
//     const responseData = await response.json();
//     if(!response.ok) {
//         throw new Error("Unable to fetch professions")
//     }

//     return responseData;
// }

export default async function  fetchAllProfession() {
    const response = await fetch(URL);
    
    const responseData = await response.json();
    if(!response.ok) {
        throw new Error("Unable to fetch professions");
    }
    return responseData;
}

export async function saveNewProfession(newProfession) {
    const response = await fetch(URL,{method: 'POST', body: JSON.stringify({name: newProfession})});
    const responseData = await response.json();
    if(!response.ok) {
        throw new Error("Unable to Save professions")
    }

    return responseData;
}