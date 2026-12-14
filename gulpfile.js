// Підключаємо Gulp і плагіни
const { src, dest, watch, series, parallel } = require('gulp');
const fs = require('fs');
const fileInclude = require('gulp-file-include');
const sass = require('gulp-sass')(require('sass'));
const cssnano = require('gulp-cssnano');
const uglify = require('gulp-uglify');
const concat = require('gulp-concat');
const rename = require('gulp-rename');
const imagemin = require('gulp-imagemin');
const browserSync = require('browser-sync').create();

// Очищення папки dist перед кожною збіркою
function clean(done) {
  fs.rmSync('dist', { recursive: true, force: true });
  done();
}

// HTML: збираємо сторінку з частин (components/*.html) через @@include
function html() {
  return src('src/app/index.html')
    .pipe(fileInclude({ prefix: '@@', basepath: '@file' }))
    .pipe(dest('dist/'))
    .pipe(browserSync.stream());
}

// SCSS -> CSS -> мініфікація -> dist/css/index.min.css
function styles() {
  return src('src/app/scss/main.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(cssnano())
    .pipe(rename('index.min.css'))
    .pipe(dest('dist/css/'))
    .pipe(browserSync.stream());
}

// JS: об'єднання всіх файлів в один + мініфікація
function scripts() {
  return src('src/app/js/**/*.js')
    .pipe(concat('index.min.js'))
    .pipe(uglify())
    .pipe(dest('dist/js/'))
    .pipe(browserSync.stream());
}

// Оптимізація зображень
function images() {
  return src('src/app/imgs/**/*', { encoding: false })
    .pipe(imagemin())
    .pipe(dest('dist/imgs/'));
}

// ЛР2: копіювання мініфікованих CSS-файлів Bootstrap (і його іконок) у dist/css
function bootstrapCss() {
  return src([
    'node_modules/bootstrap/dist/css/bootstrap.min.css',
    'node_modules/bootstrap-icons/font/bootstrap-icons.min.css'
  ]).pipe(dest('dist/css/'));
}

// ЛР2: копіювання мініфікованих JS-файлів Bootstrap у dist/js
function bootstrapJs() {
  return src('node_modules/bootstrap/dist/js/bootstrap.bundle.min.js')
    .pipe(dest('dist/js/'));
}

// ЛР2: шрифти іконок Bootstrap Icons (на них посилається bootstrap-icons.min.css)
function bootstrapIcons() {
  return src('node_modules/bootstrap-icons/font/fonts/*', { encoding: false })
    .pipe(dest('dist/css/fonts/'));
}

// ЛР5: копіювання файлу даних data.json у dist/data
function data() {
  return src('src/app/data/**/*.json')
    .pipe(dest('dist/data/'))
    .pipe(browserSync.stream());
}

// BrowserSync: локальний сервер з автооновленням сторінки
function serve(done) {
  browserSync.init({
    server: { baseDir: 'dist' }
  });
  done();
}

// Watcher: стежить за змінами у файлах і перезапускає потрібний таск
function watcher() {
  watch('src/app/**/*.html', html);
  watch('src/app/scss/**/*.scss', styles);
  watch('src/app/js/**/*.js', scripts);
  watch('src/app/imgs/**/*', images);
  watch('src/app/data/**/*.json', data);
}

// Збірка: спочатку очищення, потім усі таски паралельно
const build = series(
  clean,
  parallel(bootstrapCss, bootstrapJs, bootstrapIcons, html, styles, scripts, images, data)
);

exports.build = build;
exports.default = series(build, serve, watcher);
