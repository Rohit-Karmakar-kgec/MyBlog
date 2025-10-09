import React from 'react';
import {Logo, Container, Logout} from "../index"
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import authService from '../../appwrite/auth_service';

function Header() {
    const authStatus = useSelector((state) => {state.auth.status})
    const navigate = useNavigate()
    const navItem = [
        {
            name : "Home",
            url : '/',
            active : true
        },
        {
            name : "About",
            url : '/about',
            active : true
        },
        {
            name : "Contact",
            url : '/contact',
            active : true
        },
        {
            name : "Sign up",
            url : '/signup',
            active : !authStatus
        },
        {
            name : "Log in",
            url : '/login',
            active : !authStatus
        }
    ]

    return (
        <header>
            <Container>
                <nav>
                    <div className='flex'>
                        <Link to='/'>
                        <Logo/>
                        </Link>
                    </div>
                    <ul className='flex ml-auto'>
                        {navItem.map((item) => 
                        item.active ? (
                            <li key={item.name}>
                                <button
                                onClick={() => navigate(item.url)}
                                >
                                    {item.name}
                                </button>
                            </li>
                        ) : null
                        )}
                        {authStatus && (
                            <li>
                                <Logout/>
                            </li>
                        )}
                    </ul>
                </nav>
            </Container>
        </header>
    )
}

export default Header;