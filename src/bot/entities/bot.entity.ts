import { AllowNull, Column, DataType, Model, Table } from "sequelize-typescript"

interface IBotCreationAttr{
    user_id:number
    username?:string
    first_name:string
    last_name?:string
    language_code? : string
    phone_number?:string
}

@Table
export class Bot extends Model<Bot, IBotCreationAttr> {
    @Column({
        type: DataType.BIGINT,
        primaryKey: true
    })
    declare user_id:number


    @Column({
        type: DataType.STRING(50),
        primaryKey: true
    })
    declare username: string

    @Column({
        type: DataType.STRING(),
    })
    declare first_name: string

    @Column({
        type: DataType.STRING(),
    })
    declare last_name: string

    @Column({
        type: DataType.STRING(),
    })
    declare language_code: string

    @Column({
        type: DataType.STRING(),
    })
    declare phone_number: string

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false 
    })
    declare is_active: boolean
}
