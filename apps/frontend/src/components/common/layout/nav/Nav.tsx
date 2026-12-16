import { NavLink } from "react-router-dom";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";
import "./Nav.css";

/**
 * Navigation Interface
 * NavLink automatically adds a class to the active link
 * Show only displays its children when the visitor is signed in or signed out.
 */
export function Nav() {
    return (
        <nav>
            <NavLink to="/" end>
                Home
            </NavLink>
            <NavLink to="/bugs">
                Bugs
            </NavLink>
            <Show when="signed-in">
                <NavLink to="/collection">
                    Collection
                </NavLink>
            </Show>
            <NavLink to="/identification">
                Identification
            </NavLink>

            <Show when="signed-out">
                <SignInButton mode="modal">
                    <button>Log In</button>
                </SignInButton>
                <SignUpButton mode="modal">
                    <button>Register</button>
                </SignUpButton>
            </Show>

            <Show when="signed-in">
                <UserButton />
            </Show>
        </nav>
    );
}