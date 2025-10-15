import { Column, DataType, Model, Table } from "sequelize-typescript"

interface IUsersAttr{
    name: string
    phone: string
    email: string
    password: string
    tg_link: string
    location: string
    // regionId: number
    // districtId: number
}


@Table({tableName: "users"})
export class User extends Model<User, IUsersAttr> {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    })
    declare id: number;

    @Column({
        type: DataType.STRING(50),
        allowNull: false,
    })
    declare name: string;

    @Column({
        type: DataType.STRING(50),
        allowNull: false,
        unique: true,
    })
    declare email: string;

    @Column({
        type: DataType.STRING(50),
        allowNull: false,
        unique: true,
    })
    declare phone: string;


    @Column({
        type: DataType.STRING(100),
    })
    declare password: string;


    @Column({
        type: DataType.STRING(2000),
        
    })
    declare ref_token: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true,
    })
    declare tg_link: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false,
    })
    declare is_active: boolean;

    @Column({
        type: DataType.STRING,
        defaultValue: false,
    })
    declare is_owner: string;

    @Column({
        type: DataType.STRING,
        
    })
    declare location: string;


    @Column({
        type: DataType.UUID,
        defaultValue:DataType.UUIDV4
    })
    declare activation_link: string

}
