const gulp = require('gulp');
const sass = require('gulp-dart-sass');
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
const ejs = require('gulp-ejs');
const rename = require('gulp-rename');
const imagemin = require('gulp-imagemin');
const imageminPnguant = require('imagemin-pngquant');
const imageminMozjpeg = require('imagemin-mozjpeg');
const webp = require('gulp-webp');
const imageminSvgo = require('imagemin-svgo');
const browserSync = require('browser-sync').create();

// Sassのコンパイルタスク
const postcssOption = [ autoprefixer ]
gulp.task('sass', () => {
    return gulp.src('./src/sass/*.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(postcss(postcssOption))
        .pipe(gulp.dest('./dist/css'))
})

// htmlのコピータスク
gulp.task('html', () => {
    return gulp.src(['./src/*.html', './src/***/*.html'])
        .pipe(gulp.dest('./dist'));
})

// jsのコピータスク
gulp.task('js', () => {
    return gulp.src('./src/js/*.js')
        .pipe(gulp.dest('./dist/js'));
})

// 画像圧縮タスク
const imageminOption = [
    imageminPnguant({ quality: [0.65, 0.8] }),
    imageminMozjpeg({ quality: 80 }),
    imagemin.gifsicle(),
    imagemin.optipng(),
    imagemin.svgo()
]
gulp.task('imagemin', () => {
    return gulp.src('./src/images/**/*.{png,jpg,jpeg}')
        .pipe(imagemin(imageminOption))
        .pipe(rename(function (path) {
            path.basename;
        }))
        .pipe(webp())
        .pipe(gulp.dest('./dist/images'))
})

gulp.task('copySVG', () => {
    return gulp.src('./src/images/**/*.svg')
        .pipe(gulp.dest('./dist/images'))
});

gulp.task('copyWebP', () => {
    return gulp.src('./src/images/**/*.webp')
        .pipe(gulp.dest('./dist/images'));
});

// ローカルサーバの起動
const browserSyncOption = {
    server: './dist'
}
gulp.task('serve', (done) => {
    browserSync.init(browserSyncOption)
    done()
})

// watchタスク
gulp.task('watch', (done) => {
    gulp.watch('./src/sass/**/*.scss', gulp.series('sass'));
    gulp.watch('./src/**/*.html', gulp.series('html'));
    gulp.watch('./src/js/**/*.js', gulp.series('js'));
    gulp.watch('./src/images/*.{png,jpg,jpeg}', gulp.series('imagemin'));
    gulp.watch('./src/images/**/*.webp', gulp.series('copyWebP'));

    const browserReload = (done) => {
        browserSync.reload()
        done()
    }
    gulp.watch('./dist/**/*', browserReload)
})

// デフォルトタスク
gulp.task('default', gulp.series('sass', 'html', 'js', 'imagemin', 'copySVG', 'copyWebP', 'serve', 'watch'));

// imagemin不要な時
// gulp.task('default', gulp.series('sass', 'html', 'js', 'serve', 'watch'))
