/** @type {import('next').NextConfig} */
const dns = require("dns");

dns.setDefaultResultOrder("ipv4first")
const nextConfig = {

    images:{
        domains:[
        "images.pexels.com",
        "example.com",
        "res.cloudinary.com",
        "https://pub-d6c15762508145b89fc474261deb839d.r2.dev",
        "homepage-related.s3.us-west-1.amazonaws.com",
        "image-store-api.onrender.com",
        "gallery-api-o5vw.onrender.com",
        "7cepehhnii.execute-api.us-west-1.amazonaws.com"
        ]
    },
}

module.exports = nextConfig
