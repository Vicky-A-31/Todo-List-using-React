import React, { Component } from 'react'
import { UserContext } from '../App'

export default class Footer extends Component {

  render() {

    return (
      <footer>
        <p>© {new Date().getFullYear()} MyWebsite | All rights reserved by 
            <UserContext.Consumer>
                {(username) => <span style={{color: "wheat"}}> {username}</span>}
            </UserContext.Consumer>
        </p>
      </footer>
    )
  }
}
