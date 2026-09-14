import React, { useRef, useEffect, useState } from "react";
import { toast } from "react-toastify";
import styles from "./RegisterPage.module.css";
import { useDispatch, useSelector } from "react-redux";
import {
  authSelector,
  registerAsyncState,
} from "../../redux/reducers/authReducer";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // Input refs
  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();

  // If user is authenticated redirect him to home page

  const { user, error, loading } = useSelector(authSelector);

  useEffect(() => {
    if (user) {
      toast.success("User registered successfully ✅");
      navigate("/"); // redirect to home
    }
  }, [user, navigate]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const nameVal = nameRef.current.value;
    const emailVal = emailRef.current.value;
    const passwordVal = passwordRef.current.value;

    // Form validation
    if (
      emailVal === "" ||
      nameVal === "" ||
      passwordVal === "" ||
      passwordVal.length < 6
    ) {
      return toast.error("Please enter valid data!");
    }

    dispatch(
      registerAsyncState({
        name: nameVal,
        email: emailVal,
        password: passwordVal,
      }),
    );

    // call the signup function usig redux here
  };

  return (
    <div className={styles.formContainer}>
      <form className={styles.form} onSubmit={onSubmitHandler}>
        <h2 className={styles.loginTitle}>Sign Up</h2>
        <input
          type="text"
          name="name"
          required
          ref={nameRef}
          placeholder="Enter Name"
          className={styles.loginInput}
        />
        <input
          type="email"
          name="email"
          required
          ref={emailRef}
          className={styles.loginInput}
          placeholder="Enter Email"
        />
        <input
          type="password"
          name="password"
          required
          ref={passwordRef}
          className={styles.loginInput}
          placeholder="Enter Password"
        />
        <button className={styles.loginBtn}>
          {loading ? "..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;
