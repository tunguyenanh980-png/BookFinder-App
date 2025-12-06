import { applyMiddleware, createStore } from 'redux';
import createSagaMiddleware from 'redux-saga';
import bookReducer from './reducers';
    
    // CHÚ Ý: Dòng này trỏ ra thư mục cha (..) rồi vào sagas
    import rootSaga from '../sagas';
    
    const sagaMiddleware = createSagaMiddleware();
    
    const store = createStore(
      bookReducer,
      applyMiddleware(sagaMiddleware)
    );
    
    sagaMiddleware.run(rootSaga);
    
    export default store;