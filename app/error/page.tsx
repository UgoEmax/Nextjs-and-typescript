import {
    ValidationError,
    NotFoundError,
    UnauthorizedError,
} from "@/lib/errors";

function getProduct(id: number) {
    if (id <= 0) {
        throw new ValidationError( "Product ID must be greater than 0" )
    }

    if (id === 999) {
        throw new NotFoundError( "Product not found" )
    }

    return {
        id, name: "Laptop"
    }
}

const getAdminPage = (isAdmin: boolean) => {
    if (!isAdmin) {
        throw new UnauthorizedError("Access denied")
    } return "Welcome Admin"
}

const Page = () => {
    try {
        const product = getProduct(999)

        return <h1>{product.name}</h1>
    } catch (error) {
        if (error instanceof ValidationError) {
            return <p>Validation Error: {error.message}</p>
    }

        if (error instanceof NotFoundError) {
            return <p>Not Found: {error.message}</p>
        }

        if (error instanceof UnauthorizedError) {
            return <p>Unauthorized: {error.message}</p>
        }

    return <p>Unknown error occured.</p>
    }
    
}

export default Page