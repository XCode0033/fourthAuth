import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'
import cookieParser from 'cookie-parser';

export const homepageController = (req, res) => {
    res.render('homepage')
}

export const callbackController = (req, res) => {
    const user = req.user

    jwt.sign({user}, process.env.JWT_SECRET, {expiresIn: "1h"}, (err, token) => {
        if(err){
            console.error(err)
            return res.redirect('/')
        }
        res.cookie('token', token, {
            httpOnly:true,
            secure:false,
            sameSite:'lax',
            maxAge: 60 * 60 * 1000
        })
        res.redirect('/profile')
    })
}

export const profileController = (req ,res) => {
    res.render('profile.ejs')
}

export const profileData = (req ,res) => {
    jwt.verify(req.token, process.env.JWT_SECRET, (err, authData)=>{
        if(err){
            return res.sendStatus(403)
        }
        res.json({
            message:'User profile data gathered.',
            user: authData.user

        })
    })
}
export function verifyToken(req, res, next){
    const token = req.cookies.token;

    if(token){
        req.token = token;
        next()
    }else{
        res.sendStatus(403)
    }

}