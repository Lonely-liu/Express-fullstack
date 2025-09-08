'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    await queryInterface.bulkInsert('Users', [
        {
        nickname: 'Lonely超级管理员',
        email: 'lonely@gmail.com',
        password: '123456',
        role: 100,
        sex: 1,
        company: 'Lonely',
        introduce: 'Lonely',
        avatar: 'https://avatars.githubusercontent.com/u/10656207?v=4',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nickname: '普通用户1',
        email: 'user1@gmail.com',
        password: '123456',
        role: 0,
        sex: 1,
        company: 'Lonely',
        introduce: 'Lonely',
        avatar: 'https://avatars.githubusercontent.com/u/10656207?v=4',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nickname: '普通用户2',
        email: 'user2@gmail.com',
        password: '123456',
        role: 0,
        sex: 1,
        company: 'Lonely',
        introduce: 'Lonely',
        avatar: 'https://avatars.githubusercontent.com/u/10656207?v=4',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nickname: '普通用户3',
        email: 'user3@gmail.com',
        password: '123456',
        role: 0,
        sex: 1,
        company: 'Lonely',
        introduce: 'Lonely',
        avatar: 'https://avatars.githubusercontent.com/u/10656207?v=4',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ])
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
