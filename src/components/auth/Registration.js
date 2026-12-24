import React, { Component } from 'react'
import axios from 'axios';
import './Auth.css';
import { API_URL } from '../../api';

export default class Registration extends Component{
    constructor(props){
        super(props);

        this.state = {
            email: "",
            password: "",
            password_confirmation: "",
            registrationErrors: "",
            submitting: false
        }

        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleChange = this.handleChange.bind(this);
    }
    handleChange(event) {
        this.setState({

            [event.target.name]:event.target.value
        })
    }
    handleSubmit(event){
        const {
            email,
            password,
            password_confirmation
        } = this.state;

        event.preventDefault();
        if(password !== password_confirmation){
            this.setState({ registrationErrors: "The two passwords don't match." });
            return;
        }
        this.setState({ registrationErrors: "", submitting: true });

        axios.post(`${API_URL}/registrations`,{
            user: {
                email: email,
                password: password,
                password_confirmation: password_confirmation
            }
        },
        {withCredentials: true}
        )
        .then(response => {
            if(response.data.status === 'created'){ // shows the shop
                this.props.handleSuccessfulAuth(response.data);
            } else {
                this.setState({ registrationErrors: "We couldn't create your account. Please try again.", submitting: false });
            }
        })
        .catch(error => {
            console.log("registration error", error);
            this.setState({
                registrationErrors: error.response?.status === 422
                    ? "We couldn't create your account. This email may already be registered."
                    : "We couldn't create your account. Please try again in a moment.",
                submitting: false
            });
        });
    }
    render(){
        const { email, password, password_confirmation, registrationErrors, submitting } = this.state;
        return(
            <form onSubmit={this.handleSubmit}>
                <h1>Create your account</h1>
                <label>Email
                    <input type='email' name='email' autoComplete='email' value={email} onChange={this.handleChange} required/>
                </label>
                <label>Password
                    <input type='password' name='password' autoComplete='new-password' value={password} onChange={this.handleChange} required />
                </label>
                <label>Confirm password
                    <input type='password' name='password_confirmation' autoComplete='new-password' value={password_confirmation} onChange={this.handleChange} required />
                </label>
                {registrationErrors && <p className='auth-error' role='alert'>{registrationErrors}</p>}
                <button type='submit' disabled={submitting}>{submitting ? 'Creating account…' : 'Create account'}</button>
            </form>
        )
    }
}
