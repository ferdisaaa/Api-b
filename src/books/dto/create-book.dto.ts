import { IsInt, IsNotEmpty, IsNumber, Min } from "class-validator";

export class CreateBookDto {
    @IsNotEmpty({ message: "title harus diisi" })
    readonly title: string;

    @IsNotEmpty({ message: "author harus diisi" })
    readonly author: string;

    @IsNotEmpty({ message: "isbn harus diisi" })
    readonly isbn: string;

    @IsNotEmpty({ message: "publishedYear harus diisi" })
    @IsInt({ message: "publishedYear harus berupa angka" })
    readonly publishedYear: number;

    @IsNotEmpty({ message: "price harus diisi" })
    @IsNumber({}, { message: "price harus berupa angka" })
    @Min(0, { message: "price tidak boleh kurang dari 0" })
    readonly price: number;

    @IsNotEmpty({ message: "stock harus diisi" })
    @IsInt({ message: "stock harus berupa angka bulat" })
    @Min(0, { message: "stock tidak boleh kurang dari 0" })
    readonly stock: number;
}