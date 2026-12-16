import { NavLink } from "react-router-dom";
import { Show, SignInButton, UserButton } from "@clerk/react";
import "./Nav.css";

/**
 * Navigation Interface
 * NavLink automatically adds a class to the active link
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
            <NavLink to="/collection">
                Collection
            </NavLink> 
            <NavLink to="/identification">
                Identification
            </NavLink>

            {/* Clerk auth buttons */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginLeft: "auto" }}>
                <Show when="signed-out">
                    <SignInButton mode="modal">
                        <button style={{ padding: "6px 12px", cursor: "pointer" }}>
                            Log In
                        </button>
                    </SignInButton>
                </Show>

                <Show when="signed-in">
                    <UserButton />
                </Show>
            </div>
        </nav>
    );
}