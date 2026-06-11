const env = {
    databaseUrl: process.env.DATABASE_URL2,
    nextAuthSecret: process.env.NEXTAUTH_SECRET,
    apiUrl: process.env.NEXT_PUBLIC_API_URL,
};

//Validate required variables
if(!env.databaseUrl) {
    throw new Error("DATABASE_URL is required");
}

if (!env.nextAuthSecret) {
    throw new Error("NEXTAUTH_SECRET is required");
}

if (!env.apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is required");
}

export default env;