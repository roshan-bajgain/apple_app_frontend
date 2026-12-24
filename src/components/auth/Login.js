import React, { Component } from 'react'
import axios from 'axios';
import './Auth.css';
import { API_URL } from '../../api';

export default class Login extends Component{
    constructor(props){
        super(props);

        this.state = {
            email: "",
            password: "",
            loginErrors: "",
            submitting: false
        }

        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleChange = this.handleChange.bind(this);
    }
    handleChange(event) {
        this.setState({

            [event.target.name]:event.target.value
        });
    }
    handleSubmit(event){
        event.preventDefault();
        this.setState({ loginErrors: "", submitting: true });
        const {
            email,
            password,
        } = this.state;

        axios.post(`${API_URL}/sessions`,{
            user: {
                email: email,
                password: password
            }
        },
        {withCredentials: true}
        )
        .then(response => {
            if(response.data.logged_in){ // shows the shop
                this.props.handleSuccessfulAuth(response.data);
            } else {
                this.setState({ loginErrors: "That email and password don't match. Try again.", submitting: false });
            }
        })
        .catch(error => {
            console.log("Login error", error);
            this.setState({ loginErrors: "We couldn't log you in. Please try again in a moment.", submitting: false });
        });
    }
    render(){
        const { email, password, loginErrors, submitting } = this.state;
        return(
            <form onSubmit={this.handleSubmit}>
                <h1>Log in</h1>
                <label>Email
                    <input type='email' name='email' autoComplete='email' value={email} onChange={this.handleChange} required/>
                </label>
                <label>Password
                    <input type='password' name='password' autoComplete='current-password' value={password} onChange={this.handleChange} required />
                </label>
                {loginErrors && <p className='auth-error' role='alert'>{loginErrors}</p>}
                <button type='submit' disabled={submitting}>{submitting ? 'Logging in…' : 'Log in'}</button>
            </form>
        )
    }
}
