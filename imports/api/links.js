import { Meteor } from 'meteor/meteor';
import { Mongo } from 'meteor/mongo';

export const LinksCollection = new Mongo.Collection('links');

if (Meteor.isServer) {
  Meteor.publish('links', async function () {

    const id = await LinksCollection.findOneAsync({})._id;
    return LinksCollection.find({ _id: id }, { fields: { _id: 1, title: 1, url: 1, createdAt: 1, objectId: 1 } });
  });
}
