import passport from 'passport'
import GoogleStrategy from 'passport-google-oauth2'
import db from './db.js'
import express from 'express'

passport.use(
    "google",
    new GoogleStrategy({
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: "http://localhost:3006/auth/google/callback",
        userProfileURL: "https://www.googleapis.com/oauth2/v3/userinfo",
    }, async(accessToken, refreshToken, profile, cb) => {
        try{
            const findMatch = await db.query(`SELECT * FROM users WHERE email = $1`, [profile.email])
            if(findMatch.rows.length === 0) {
                const newUser = await db.query(
                    `
                    INSERT INTO users (email, password)
                    VALUES ($1, $2)
                    RETURNING *
                    `, [profile.email, "google-password"]
                )
                return cb(null, newUser.rows[0])
            }else{
                return cb(null, findMatch.rows[0])
            }
        }catch(err){
            return cb(err)
        }


    })
)

export default passport;