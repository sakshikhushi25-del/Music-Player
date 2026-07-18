export const initialState = [];
export function favoriteReducer(state, action) {
    switch(action.type) {
        case "ADD_FAVORITE":
            const alreadyExists = state.find(
                (song) => song.id === action.payload.id
            );
            if(alreadyExists) {
                return state;
            }
            return [...state, action.payload];
        case "REMOVE_FAVORITE":
            return state.filter(
                (song) => song.id !== action.payload
            );
        case "CLEAR_FAVORITES":
            return [];
        default:
            return state;
    }
}