FROM node:22-alpine

WORKDIR /nodeapp

COPY package*.json .

RUN npm install

COPY . .

ENV PORT=8080

EXPOSE $ENV

CMD [ "npm", "start" ]
