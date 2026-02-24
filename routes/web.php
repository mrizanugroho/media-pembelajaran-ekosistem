<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

use App\Http\Controllers\QuizController;

Route::get('/quiz/{id}', [QuizController::class, 'show']);
Route::get('/', function () {
    return view('index');
});

Route::get('/kompetensi', function () {
    return view('kompetensi');
})->name('kompetensi');

Route::get('/halaman_materi', function () {
    return view('halaman_materi');
})->name('halaman_materi');

Route::prefix('materi1')->group(function () {
    Route::get('/tujuan', function () {
        return view('materi_1.tujuan_dan_apersepsi');
    })->name('materi1.tujuan');

    Route::get('/halaman1', function () {
        return view('materi_1.halaman_materi1');
    })->name('materi1.halaman1');

        Route::get('/halaman1.2', function () {
        return view('materi_1.halaman_materi1_2');
    })->name('materi1.halaman1_2');
    
        Route::get('/halaman_simulasi', function () {
        return view('materi_1.halaman_simulasi_hutan');
    })->name('materi1.halaman_simulasi');

        Route::get('/petunjuk_kuis', function () {
        return view('materi_1.petunjuk_kuis');
    })->name('materi1.petunjuk_kuis');

        Route::get('/quiz1', function () {
        return view('materi_1.quiz1');
    })->name('materi1.quiz1');
    
        Route::get('/quiz2', function () {
        return view('materi_1.halaman_kuis2');
    })->name('materi1.quiz2');

        Route::get('/relfeksi_materi1', function () {
        return view('materi_1.refleksi_materi1');
    })->name('materi1.refleksi1');
});