<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\Topic;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ArticleSeeder extends Seeder
{
    /**
     * Seed original CodingAsik learning articles.
     */
    public function run(): void
    {
        $topics = collect([
            'Tips & Tutorial' => 'Panduan langkah demi langkah untuk praktik web development.',
            'Programmming' => 'Konsep dan teknik pemrograman untuk membangun aplikasi.',
            'Teknologi' => 'Perangkat, tools, dan praktik yang mendukung pengembangan web.',
        ])->mapWithKeys(function (string $description, string $name) {
            $topic = Topic::updateOrCreate(
                ['slug' => Str::slug($name)],
                [
                    'name' => $name,
                    'type' => 'article',
                    'description' => $description,
                ]
            );

            return [$name => $topic];
        });

        $author = User::query()->firstOrCreate(
            ['email' => 'editor@codingasik.test'],
            [
                'name' => 'Editor CodingAsik',
                'username' => 'codingasik-editor',
                'password' => Str::random(40),
            ]
        );

        foreach ($this->articles() as $articleData) {
            $article = Article::updateOrCreate(
                ['slug' => Str::slug($articleData['title'])],
                [
                    'user_id' => $author->id,
                    'title' => $articleData['title'],
                    'synopsis' => $articleData['synopsis'],
                    'body' => $articleData['body'],
                    'image' => null,
                    'published' => true,
                ]
            );

            $article->topics()->syncWithoutDetaching([
                $topics[$articleData['topic']]->id,
            ]);
        }
    }

    /**
     * @return array<int, array{title: string, synopsis: string, body: string, topic: string}>
     */
    private function articles(): array
    {
        return [
            [
                'title' => 'HTML Semantik: Dasar Aksesibilitas Web',
                'synopsis' => 'Pelajari cara menyusun halaman dengan elemen HTML yang menjelaskan makna dan struktur konten.',
                'topic' => 'Programmming',
                'body' => <<<'MARKDOWN'
HTML semantik memberi arti pada struktur halaman, bukan hanya tampilannya. Elemen seperti `header`, `nav`, `main`, `article`, dan `footer` membantu browser, mesin pencari, serta teknologi bantu memahami konten.

## Mulai dari struktur dokumen

Gunakan satu area `main` untuk konten utama dan kelompokkan navigasi di dalam `nav`. Pilih `article` untuk konten yang dapat berdiri sendiri, misalnya artikel atau kartu berita. Jangan memilih elemen hanya karena gaya bawaan browser—tampilan tetap dapat diatur dengan CSS.

```html
<main>
  <article>
    <h1>Belajar HTML Semantik</h1>
    <p>Konten artikel dimulai di sini.</p>
  </article>
</main>
```

## Heading dan aksesibilitas

Susun heading secara hierarkis dan beri label yang jelas pada kontrol formulir. Elemen native seperti tombol, tautan, dan input sudah memiliki perilaku keyboard yang baik; gunakan elemen tersebut sebelum membuat kontrol khusus.

Periksa halaman dengan keyboard dan accessibility tree. HTML yang bermakna membuat antarmuka lebih mudah digunakan dan lebih mudah dirawat.
MARKDOWN,
            ],
            [
                'title' => 'CSS Grid dan Flexbox: Memilih Layout yang Tepat',
                'synopsis' => 'Kenali kapan memakai Flexbox dan kapan Grid untuk membuat layout responsif yang mudah dipahami.',
                'topic' => 'Tips & Tutorial',
                'body' => <<<'MARKDOWN'
Flexbox dan CSS Grid menyelesaikan masalah layout yang berbeda. Flexbox mengatur elemen pada satu sumbu, sedangkan Grid membantu menyusun baris dan kolom secara bersamaan.

## Gunakan Flexbox untuk satu dimensi

Bar navigasi, kelompok tombol, dan deretan metadata biasanya cocok dengan Flexbox. Gunakan `gap` untuk jarak antar elemen agar spacing tidak bergantung pada margin setiap anak.

```css
.toolbar {
  display: flex;
  align-items: center;
  gap: 1rem;
}
```

## Gunakan Grid untuk susunan dua dimensi

Grid cocok untuk galeri, katalog, dan dashboard. `repeat` bersama `minmax` dapat membuat jumlah kolom menyesuaikan ruang yang tersedia tanpa banyak breakpoint.

Mulai dari kebutuhan konten, lalu pilih primitive layout yang paling sederhana. Uji pada lebar mobile dan desktop, serta pastikan urutan visual tetap masuk akal ketika kolom menyusut.
MARKDOWN,
            ],
            [
                'title' => 'JavaScript Async/Await dan Penanganan Error',
                'synopsis' => 'Tulis alur asynchronous yang mudah dibaca, termasuk status loading dan kegagalan request.',
                'topic' => 'Programmming',
                'body' => <<<'MARKDOWN'
`async` dan `await` membuat alur Promise terlihat seperti kode berurutan. Keduanya tidak menghilangkan kemungkinan gagal, jadi setiap request tetap membutuhkan penanganan error yang sesuai.

```js
async function loadProfile() {
  const response = await fetch("/api/profile");

  if (!response.ok) {
    throw new Error("Profil tidak dapat dimuat");
  }

  return response.json();
}
```

Tangani error di batas yang dapat memberi konteks kepada pengguna. Tampilkan status loading selama pekerjaan berlangsung, lalu sediakan pesan dan aksi pemulihan yang jelas ketika request gagal.

Hindari menangkap error lalu mengembalikan data kosong seolah-olah request sukses. Kegagalan yang terlihat lebih mudah didiagnosis dan tidak menyamarkan masalah data.
MARKDOWN,
            ],
            [
                'title' => 'Validasi Form dengan Laravel Form Request',
                'synopsis' => 'Pisahkan aturan validasi dari controller agar kontrak input mudah digunakan kembali dan diuji.',
                'topic' => 'Tips & Tutorial',
                'body' => <<<'MARKDOWN'
Form Request mengelompokkan otorisasi dan validasi untuk satu jenis request. Controller kemudian menerima data yang sudah lolos aturan, sehingga tanggung jawabnya lebih mudah dibaca.

Buat request dengan Artisan:

```bash
php artisan make:request StoreArticleRequest
```

Letakkan aturan input pada `rules()` dan batasi aksi yang boleh dilakukan pada `authorize()`. Jika validasi bergantung pada pengguna atau data tersimpan, gunakan aturan yang sesuai dengan batas akses aplikasi.

Di controller, gunakan `$request->validated()` untuk mendapatkan data yang diperbolehkan. Hindari menyimpan seluruh input mentah—whitelist field yang memang boleh diubah. Uji request valid, input yang tidak valid, serta pengguna yang tidak berhak mengirim perubahan.
MARKDOWN,
            ],
            [
                'title' => 'Menghindari N+1 Query pada Eloquent',
                'synopsis' => 'Gunakan eager loading dan pengukuran query untuk menjaga halaman tetap cepat saat data bertambah.',
                'topic' => 'Programmming',
                'body' => <<<'MARKDOWN'
Masalah N+1 muncul ketika aplikasi mengambil daftar model, lalu menjalankan query tambahan untuk setiap relasi yang dibaca. Halaman tetap terlihat benar, tetapi jumlah query bertambah seiring banyaknya data.

Misalnya, saat setiap artikel menampilkan nama penulis, muat relasinya bersama daftar:

```php
$articles = Article::query()
    ->with('user')
    ->latest()
    ->paginate(12);
```

Pilih relasi yang benar-benar dipakai pada tampilan. Untuk agregat seperti jumlah komentar, gunakan `withCount` daripada memuat seluruh koleksi hanya untuk menghitungnya.

Periksa query saat menguji halaman dengan beberapa record. Eager loading yang tepat menjaga query tetap terkendali tanpa mengambil kolom atau relasi yang tidak diperlukan.
MARKDOWN,
            ],
            [
                'title' => 'Dasar Git: Branch, Commit, dan Pull Request',
                'synopsis' => 'Bangun alur kerja Git yang aman dengan perubahan kecil, pesan commit jelas, dan review terarah.',
                'topic' => 'Teknologi',
                'body' => <<<'MARKDOWN'
Git menyimpan riwayat perubahan sehingga pekerjaan dapat ditinjau dan dipulihkan. Branch membantu mengisolasi satu perubahan agar tidak bercampur dengan pekerjaan lain.

```bash
git switch -c feat/search-filter
git status
git add resources/js
git commit -m "Add series search filter"
```

Sebelum commit, tinjau staged diff dan pastikan tidak ada file rahasia, hasil build yang tak diminta, atau perubahan tak terkait. Buat commit yang kecil dan jelaskan hasilnya, bukan sekadar nama file.

Pull request memberi ruang untuk membahas keputusan dan menjalankan pemeriksaan otomatis. Review yang baik memeriksa perilaku, kasus tepi, dan keterbacaan tanpa mengubah ruang lingkup menjadi pekerjaan lain.
MARKDOWN,
            ],
            [
                'title' => 'Index Database: Kapan dan Bagaimana Memakainya',
                'synopsis' => 'Pahami hubungan antara query, indeks, dan biaya tulis sebelum menambah indeks ke tabel.',
                'topic' => 'Programmming',
                'body' => <<<'MARKDOWN'
Indeks membantu database menemukan baris tanpa memindai seluruh tabel. Kolom yang sering dipakai untuk pencarian, pengurutan, atau join bisa menjadi kandidat, tetapi indeks bukan optimasi gratis.

Mulailah dari query nyata. Periksa kondisi `where`, urutan `order by`, dan foreign key yang digunakan, lalu gunakan `EXPLAIN` untuk melihat rencana eksekusi database.

Indeks mempercepat pembacaan tertentu, namun menambah ruang simpan dan pekerjaan pada setiap insert atau update. Indeks gabungan juga mengikuti urutan kolom; pilih berdasarkan pola query yang memang dipakai.

Ukur sebelum dan sesudah perubahan dengan data yang representatif. Hindari menambahkan indeks hanya karena sebuah kolom terlihat penting pada model.
MARKDOWN,
            ],
            [
                'title' => 'Menulis Feature Test Laravel yang Bernilai',
                'synopsis' => 'Uji kontrak endpoint melalui request nyata, termasuk validasi dan hak akses yang penting.',
                'topic' => 'Tips & Tutorial',
                'body' => <<<'MARKDOWN'
Feature test memeriksa perilaku aplikasi dari sudut pandang request. Tes yang paling berguna memastikan hasil yang dapat diamati pengguna tetap benar, bukan mengulang detail implementasi.

Untuk endpoint penyimpanan, uji minimal satu request valid dan satu kasus penting seperti validasi gagal atau pengguna tanpa izin. Gunakan factory untuk membuat data yang dibutuhkan dan bersihkan database antar tes dengan trait yang tersedia.

```php
$response = $this->actingAs($user)->post('/articles', [
    'title' => 'Belajar testing',
    'body' => 'Konten',
]);

$response->assertRedirect();
$this->assertDatabaseHas('articles', ['title' => 'Belajar testing']);
```

Jalankan selector test terkecil selama pengembangan, lalu jalankan suite yang relevan sebelum menggabungkan perubahan. Tes yang cepat dan fokus memberi umpan balik yang lebih konsisten.
MARKDOWN,
            ],
        ];
    }
}
