import {Component} from 'react'
import './index.css'

class EditableTextInput extends Component {
  state = {
    userInput: '',
    displayEdit: false,
  }

  onChangeInput = event => {
    this.setState({userInput: event.target.value})
  }

  onClickSaveBtn = () => {
    this.setState({displayEdit: true})
  }

  onClickEditBtn = () => {
    this.setState({displayEdit: false})
  }

  render() {
    const {displayEdit, userInput} = this.state
    return (
      <div className="bg-container">
        <div className="main-container">
          <h1 className="edit-text-heading">Editable Text Input</h1>
          <div className="edit-text-container">
            {displayEdit ? (
              <p className="editable-text">{userInput}</p>
            ) : (
              <input
                type="text"
                className="ip"
                onChange={this.onChangeInput}
                value={userInput}
              />
            )}
            {displayEdit ? (
              <button
                type="button"
                className="edit-btn"
                onClick={this.onClickEditBtn}
              >
                Edit
              </button>
            ) : (
              <button
                type="button"
                className="save-btn"
                onClick={this.onClickSaveBtn}
              >
                Save
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default EditableTextInput
