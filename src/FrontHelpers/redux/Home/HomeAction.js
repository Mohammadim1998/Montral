import { API } from '../../Funcs/AxiosFuncs/APIFunc'
import axios from 'axios'

export const AddBoardResourceCategoryAction = Data => async dispatch => {
  try {
    const { data } = await axios.post(
      `${API}BoardResources/AddBoardResourceCategory/${Data.BoardID}`,
      Data.body,
      {
        headers: {
          'x-auth-token': undefined,
          'x-auth-token-server': undefined
        }
      }
    )

    console.log(data)

    dispatch({
      type: undefined,
      Payload: data
    })
  } catch (err) {
    console.log(err)
  }
}
export const TestOneAction = Data => async dispatch => {
  try {
    const { data } = await axios.get(`${API}Home`, {
      headers: {
        'x-auth-token': undefined,
        'x-auth-token-server': undefined
      }
    })

    console.log(data)
  } catch (err) {
    console.log(err)
  }
}
export const TestTwoAction = Data => async dispatch => {
  try {
    const { data } = await axios.post(`${API}`, Data, {
      headers: {
        'x-auth-token': 'AuthToken',
        'x-auth-token-server': 'ServerToken'
      }
    })

    console.log(data)
  } catch (err) {
    console.log(err)
  }
}

export const TestAction = Data => async dispatch => {
  try {
    const { data } = await axios.get(
      `https://jsonplaceholder.typicode.com/todos/1`,
      {
        headers: {
          'x-auth-token': undefined,
          'x-auth-token-server': undefined
        }
      }
    )

    console.log(data)
  } catch (err) {
    console.log(err)
  }
}
