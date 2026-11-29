import { createStore } from 'vuex';
import CoachModule from './modules/coach.js';
import RequestModule from './modules/request.js';
import AuthModule from './modules/auth.js';
import professionModule from './modules/profession.js';

const store = createStore({
  modules: {
    profession: professionModule,
    coach: CoachModule,
    request: RequestModule,
    auth: AuthModule,
  },
});

export default store;
