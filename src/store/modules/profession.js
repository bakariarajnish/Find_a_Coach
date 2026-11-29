import fetchAllProfession, {saveNewProfession} from "../../services/profession-service";

export default {
    namespaced: true,
    state() {
        return {
            professions: []
        }
    },
    getters: {
        getProfessions(state) {
            return state.professions;
        }
    },
    actions: {
        async loadProfessions(context) {
            const professions = await fetchAllProfession();
            const professionData = [];
            for(let pKey in professions) {
                professionData.push({id: pKey, ...professions[pKey]});
            }
            context.commit('allProfessions', professionData)
        },  
        async saveProfessionData(context, data) {
               const response = await saveNewProfession(data);
               console.log(response);
               context.commit('setProfession', data);
        }
    },
    mutations: {
        allProfessions(state, professions) {
            state.professions  = professions;
        },
        setProfession(state, data) {
            state.professions.push({name: data})
        }
    }
}

