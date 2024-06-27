FROM node:18-bullseye

WORKDIR /server-mart-authentication

COPY . .

RUN npm install --legacy-peer-deps
RUN npm run build

EXPOSE 3000

CMD [ "npm", "start" ]