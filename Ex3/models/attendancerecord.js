'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class AttendanceRecord extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
        AttendanceRecord.belongsTo(models.Student);
  AttendanceRecord.belongsTo(models.Class);
    }
  }
  AttendanceRecord.init({
    date: DataTypes.DATEONLY,
    status: DataTypes.STRING,
    StudentId: DataTypes.INTEGER,
    ClassId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'AttendanceRecord',
  });
  return AttendanceRecord;
};