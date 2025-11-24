// app.js - File utama untuk aplikasi Express.js
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// Inisialisasi Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes untuk lokasi kampus
app.get('/api/lokasi', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('lokasi_kampus')
      .select(`
        *,
        aksesibilitas:aksesibilitas_id(id, status_aksesibilitas),
        akses_kendaraan:akses_kendaraan_id(id, jenis_kendaraan),
        kondisi_jalan:kondisi_jalan_id(id, status_kondisi),
        kondisi_trotoar:kondisi_trotoar_id(id, status_kondisi)
      `)
      .order('no', { ascending: true });
    
    if (error) throw error;
    
    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get lokasi by ID
app.get('/api/lokasi/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('lokasi_kampus')
      .select(`
        *,
        aksesibilitas:aksesibilitas_id(id, status_aksesibilitas),
        akses_kendaraan:akses_kendaraan_id(id, jenis_kendaraan),
        kondisi_jalan:kondisi_jalan_id(id, status_kondisi),
        kondisi_trotoar:kondisi_trotoar_id(id, status_kondisi)
      `)
      .eq('id', id)
      .single();
    
    if (error) throw error;
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Lokasi tidak ditemukan'
      });
    }
    
    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Create lokasi baru
app.post('/api/lokasi', async (req, res) => {
  try {
    const {
      no,
      lokasi,
      titik_lokasi,
      link_lokasi,
      deskripsi,
      aksesibilitas_id,
      akses_kendaraan_id,
      kondisi_jalan_id,
      kondisi_trotoar_id,
      longitude,
      latitude
    } = req.body;
    
    // Validasi input
    if (!lokasi) {
      return res.status(400).json({
        success: false,
        message: 'Nama lokasi harus diisi'
      });
    }
    
    const { data, error } = await supabase
      .from('lokasi_kampus')
      .insert([{
        no,
        lokasi,
        titik_lokasi,
        link_lokasi,
        deskripsi,
        aksesibilitas_id,
        akses_kendaraan_id,
        kondisi_jalan_id,
        kondisi_trotoar_id,
        longitude,
        latitude
      }])
      .select();
    
    if (error) throw error;
    
    res.status(201).json({
      success: true,
      data: data[0],
      message: 'Lokasi berhasil ditambahkan'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update lokasi
app.put('/api/lokasi/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      no,
      lokasi,
      titik_lokasi,
      link_lokasi,
      deskripsi,
      aksesibilitas_id,
      akses_kendaraan_id,
      kondisi_jalan_id,
      kondisi_trotoar_id,
      longitude,
      latitude
    } = req.body;
    
    // Validasi input
    if (!lokasi) {
      return res.status(400).json({
        success: false,
        message: 'Nama lokasi harus diisi'
      });
    }
    
    const { data, error } = await supabase
      .from('lokasi_kampus')
      .update({
        no,
        lokasi,
        titik_lokasi,
        link_lokasi,
        deskripsi,
        aksesibilitas_id,
        akses_kendaraan_id,
        kondisi_jalan_id,
        kondisi_trotoar_id,
        longitude,
        latitude,
        updated_at: new Date()
      })
      .eq('id', id)
      .select();
    
    if (error) throw error;
    
    if (data.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Lokasi tidak ditemukan'
      });
    }
    
    res.status(200).json({
      success: true,
      data: data[0],
      message: 'Lokasi berhasil diperbarui'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Delete lokasi
app.delete('/api/lokasi/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const { error } = await supabase
      .from('lokasi_kampus')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    
    res.status(200).json({
      success: true,
      message: 'Lokasi berhasil dihapus'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Routes untuk data referensi aksesibilitas
app.get('/api/aksesibilitas', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('aksesibilitas')
      .select('*')
      .order('id', { ascending: true });
    
    if (error) throw error;
    
    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Routes untuk data referensi akses kendaraan
app.get('/api/akses-kendaraan', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('akses_kendaraan')
      .select('*')
      .order('id', { ascending: true });
    
    if (error) throw error;
    
    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Routes untuk data referensi kondisi infrastruktur
app.get('/api/kondisi-infrastruktur', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('kondisi_infrastruktur')
      .select('*')
      .order('id', { ascending: true });
    
    if (error) throw error;
    
    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ------------ API untuk Buildings --------------//

// Get all buildings
app.get('/api/buildings', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('buildings')
      .select('*')
      .order('no_fakultas', { ascending: true });
    
    if (error) throw error;
    
    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get buildings by ID
app.get('/api/buildings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('buildings')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Gedung tidak ditemukan'
      });
    }
    
    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get buildings by fakultas
app.get('/api/buildings/fakultas/:no_fakultas', async (req, res) => {
  try {
    const { no_fakultas } = req.params;
    const { data, error } = await supabase
      .from('buildings')
      .select('*')
      .eq('no_fakultas', no_fakultas)
      .order('gedung', { ascending: true });
    
    if (error) throw error;
    
    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Create new building
app.post('/api/buildings', async (req, res) => {
  try {
    const {
      no_fakultas,
      fakultas,
      gedung,
      longitude,
      latitude,
      keterangan
    } = req.body;
    
    // Validasi input
    if (!gedung) {
      return res.status(400).json({
        success: false,
        message: 'Nama gedung harus diisi'
      });
    }
    
    const { data, error } = await supabase
      .from('buildings')
      .insert([{
        no_fakultas,
        fakultas,
        gedung,
        longitude,
        latitude,
        keterangan
      }])
      .select();
    
    if (error) throw error;
    
    res.status(201).json({
      success: true,
      data: data[0],
      message: 'Gedung berhasil ditambahkan'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update building
app.put('/api/buildings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      no_fakultas,
      fakultas,
      gedung,
      longitude,
      latitude,
      keterangan
    } = req.body;
    
    // Validasi input
    if (!gedung) {
      return res.status(400).json({
        success: false,
        message: 'Nama gedung harus diisi'
      });
    }
    
    const { data, error } = await supabase
      .from('buildings')
      .update({
        no_fakultas,
        fakultas,
        gedung,
        longitude,
        latitude,
        keterangan
      })
      .eq('id', id)
      .select();
    
    if (error) throw error;
    
    if (data.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Gedung tidak ditemukan'
      });
    }
    
    res.status(200).json({
      success: true,
      data: data[0],
      message: 'Gedung berhasil diperbarui'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Delete building
app.delete('/api/buildings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const { error } = await supabase
      .from('buildings')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    
    res.status(200).json({
      success: true,
      message: 'Gedung berhasil dihapus'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;