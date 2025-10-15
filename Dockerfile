# base image
FROM node:10.16.0

# set working directory
RUN mkdir /react
WORKDIR /react

# add `/react/node_modules/.bin` to $PATH
ENV PATH /react/node_modules/.bin:$PATH

# install and cache app dependencies
COPY . /react
RUN rm -r .git
RUN npm cache clean --force
RUN npm install --silent

# build the app
RUN npm run build

# expose the port
EXPOSE 3030

# run the app
CMD ["npm", "run", "dev"]
#CMD ["npm", "start"]