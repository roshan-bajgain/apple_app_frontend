import React, { Component } from 'react';
import './App.css';
import axios from 'axios';
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import Home from './components/Home';
import NotFound from './components/NotFound';
import Orders from './components/Orders';
import { login } from './features/cartSlice';

class App extends Component {
  
  constructor(){

    super();

    this.state = {
      loggedInStatus: "NOT_LOGGED_IN",
      user: {},
      loginPage: true
    };
    this.handleLogin = this.handleLogin.bind(this);
    this.handleLogout = this.handleLogout.bind(this);
    this.handleSessions = this.handleSessions.bind(this);
  }

  checkLoginStatus() {
    axios.get("http://localhost:3000/logged_in",{ withCredentials: true}).then(response => {
      console.log("logged in?", response);
      if(response.data.logged_in &&  this.state.loggedInStatus ==="NOT_LOGGED_IN"){
        this.setState({
          loggedInStatus: "LOGGED_IN",
          user: response.data.user
        })
        localStorage.setItem("emailAddress", response.data.user.email);
        this.props.login(response.data.user.email);
      }else if(!response.data.logged_in && this.state.loggedInStatus === "LOGGED_IN"){
        this.setState({
          loggedInStatus: "NOT_LOGGED_IN",
          user: {}
        })
      }
    })
    .catch(error => {
      console.log("check login error", error);
    });
  }

  componentDidMount(){
    this.checkLoginStatus();
  }

  handleLogout(){
    this.setState({
      loggedInStatus: "NOT_LOGGED_IN",
      user: {},
      loginPage: true
    });
  }


  handleSessions(newState){
    this.setState({
      loggedInStatus: "NOT_LOGGED_IN",
      user: {},
      loginPage: newState
    });
  }

  handleLogin(data){
    this.setState({
      loggedInStatus:"LOGGED_IN",
      user: data.user,
      loginPage: true
    })
    localStorage.setItem("emailAddress", data.user.email);
    this.props.login(data.user.email);
    console.log(this.state.user.email)
  }

  render() {
    return (
      <div className="App">
        <BrowserRouter>
          <ToastContainer autoClose={2000}/>
          <Routes>
            <Route path="/" element={<Home isAdmin={Boolean(this.state.user.admin)} loginPage={this.state.loginPage} handleLogin={this.handleLogin} loggedInStatus={this.state.loggedInStatus} handleLogout={this.handleLogout} handleSessions= {this.handleSessions} />} />
            <Route path='/cart' element={<Cart loggedInStatus={this.state.loggedInStatus} />} />
            <Route path='/orders' element={<Orders />} />
            <Route path='/not-found' element={<NotFound />} />
            <Route path='*' element={<Navigate to='/not-found' />} />
          </Routes>
        </BrowserRouter>
      </div>
    );
  }
}

export default connect(null, { login })(App);
