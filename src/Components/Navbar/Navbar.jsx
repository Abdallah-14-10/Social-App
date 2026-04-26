import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
  NavbarMenuToggle,
  NavbarMenuItem,
  NavbarMenu,
} from "@heroui/react";
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

export default function MyNavbar() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const loggedMenunItems = ["home", "Log Out"];
  const unloggedMenunItems = ["register", "login"];
  const navigate = useNavigate();

  const { userTokenn, setuserTokenn } = useContext(AuthContext);

  function logout() {
    localStorage.removeItem("usertokn");
    setuserTokenn(null);
    navigate("/login");
  }

  return (
    <Navbar>
      <NavbarMenuToggle
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        className="sm:hidden"
      />

      <NavbarBrand>
        <p className="font-bold text-inherit">
          <Link to="/">SOCIAL-APP</Link>
        </p>
      </NavbarBrand>

      <NavbarContent as="div" justify="end">
        <NavbarContent className="hidden sm:flex gap-4" justify="center">
          {userTokenn !== null && (
            <NavbarItem>
              <Link color="foreground" to="/">
                Home
              </Link>
            </NavbarItem>
          )}

          {userTokenn === null && (
            <>
              <NavbarItem>
                <Link color="foreground" to="/Login">
                  Login
                </Link>
              </NavbarItem>
              <NavbarItem>
                <Link color="foreground" to="/register">
                  Register
                </Link>
              </NavbarItem>
            </>
          )}
        </NavbarContent>

        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="secondary"
              name="Jason Hughes"
              size="sm"
              src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="profile" textValue="Profile">
              <Link to="/profile" className="w-full block">
                Profile
              </Link>
            </DropdownItem>

            {/* ✅ اضفنا Change Password */}
            <DropdownItem key="change-password" textValue="Change Password">
              <Link to="/change-password" className="w-full block">
                Change Password
              </Link>
            </DropdownItem>

            <DropdownItem
              key="logout"
              color="danger"
              onClick={() => logout()}
              textValue="Log Out"
            >
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>

      <NavbarMenu>
        {userTokenn
          ? loggedMenunItems.map((item, index) => (
              <NavbarMenuItem key={`${item}-${index}`}>
                <Link
                  onClick={item === "Log Out" ? logout : undefined}
                  className="w-full block"
                  color={
                    index === 2
                      ? "primary"
                      : index === loggedMenunItems.length - 1
                        ? "danger"
                        : "foreground"
                  }
                  to={item === "Log Out" ? "/login" : `/${item}`}
                  size="lg"
                >
                  {item}
                </Link>
              </NavbarMenuItem>
            ))
          : unloggedMenunItems.map((item, index) => (
              <NavbarMenuItem key={`${item}-${index}`}>
                <Link
                  className="w-full block"
                  color={
                    index === 2
                      ? "primary"
                      : index === unloggedMenunItems.length - 1
                        ? "danger"
                        : "foreground"
                  }
                  to={`/${item}`}
                  size="lg"
                >
                  {item}
                </Link>
              </NavbarMenuItem>
            ))}
      </NavbarMenu>
    </Navbar>
  );
}
